import {useRef, useSyncExternalStore} from 'react';
import {useLoaderData} from 'react-router';
import type {Route} from './+types/wishlist';
import {ProductCard} from '~/components/shop/ProductCard';
import {
  FALLBACK_PRODUCTS,
  SHOP_PRODUCT_FRAGMENT,
  type ShopProduct,
} from '~/components/shop/shopData';
import {APPOINTMENT_URL} from '~/components/site/links';
import {
  ArrowPill,
  CONTAINER,
  Eyebrow,
  SplitWords,
  useScrollReveal,
} from '~/components/site/ui';
import {gsap, prefersReducedMotion, useGsapContext} from '~/lib/gsap';
import {useWishlist, wishlistFromRequest} from '~/lib/wishlist';

export const meta: Route.MetaFunction = () => [
  {title: 'Your Wishlist | Hatwater House'},
  {name: 'robots', content: 'noindex'},
];

export const handle = {fullBleed: true};

export async function loader({context, request}: Route.LoaderArgs) {
  const {storefront} = context;
  const handles = wishlistFromRequest(request);

  // Saved handles come from the hw_wishlist cookie, newest first.
  const products = await Promise.all(
    handles.map((handle) =>
      storefront
        .query(WISHLIST_PRODUCT_QUERY, {
          variables: {
            handle,
            country: storefront.i18n.country,
            language: storefront.i18n.language,
          },
          cache: storefront.CacheShort(),
        })
        .then(({product}) => product as ShopProduct | null)
        .catch((error: unknown) => {
          console.error(error);
          return null;
        })
        .then(
          (product) =>
            product ??
            FALLBACK_PRODUCTS.find((item) => item.handle === handle) ??
            null,
        ),
    ),
  );

  return {products: products.filter(Boolean) as ShopProduct[]};
}

const noop = () => () => {};
/** False during SSR and hydration, true afterwards. */
function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

export default function Wishlist() {
  const {products} = useLoaderData<typeof loader>();
  const {has} = useWishlist();
  const hydrated = useHydrated();
  // Unsaving a hat on this page removes its card straight away.
  const saved = hydrated
    ? products.filter((product) => has(product.handle))
    : products;

  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);

  useGsapContext(rootRef, () => {
    if (prefersReducedMotion()) return;
    gsap
      .timeline({defaults: {ease: 'expo.out'}})
      .from('[data-intro="title"] [data-word]', {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.08,
      })
      .from(
        '[data-intro="fade"]',
        {autoAlpha: 0, y: 24, duration: 1, stagger: 0.1},
        0.35,
      )
      .from(
        '[data-intro="rule"]',
        {scaleX: 0, transformOrigin: 'left center', duration: 1.4},
        0.2,
      )
      .from(
        '[data-card]',
        {autoAlpha: 0, y: 40, duration: 0.9, stagger: 0.07, clearProps: 'all'},
        0.4,
      );
  });

  const count = saved.length;

  return (
    <div
      ref={rootRef}
      className="hw-page bg-hw-cream font-grotesk text-hw-espresso"
    >
      <header
        className={`${CONTAINER} grid gap-[clamp(28px,3vw,56px)] pb-[clamp(36px,4vw,72px)] pt-[clamp(48px,7vw,130px)] lg:grid-cols-[1.4fr_1fr] lg:items-end`}
      >
        <div className="flex flex-col gap-[clamp(18px,1.6vw,28px)]">
          <div data-intro="fade">
            <Eyebrow>Your Selection</Eyebrow>
          </div>
          <h1
            data-intro="title"
            className="m-0 font-display text-[clamp(52px,7.4vw,142px)] font-normal leading-[0.95] tracking-[-0.01em] text-hw-espresso"
          >
            <SplitWords text="Your Wishlist" />
          </h1>
        </div>
        <div className="flex flex-col gap-6 lg:pb-[0.6vw]">
          <p
            data-intro="fade"
            className="m-0 max-w-[46ch] font-display text-[clamp(20px,1.4vw,25px)] leading-[1.35] text-hw-espresso"
          >
            The hats you have set aside, kept here until you are ready to make
            one your own.
          </p>
          <p
            data-intro="fade"
            role="status"
            aria-live="polite"
            className="m-0 text-[clamp(12px,0.75vw,14px)] uppercase tracking-[0.18em] text-hw-copper"
          >
            {count} {count === 1 ? 'Hat' : 'Hats'} Saved · Made to Order
          </p>
        </div>
        <span
          data-intro="rule"
          aria-hidden
          className="h-px w-full bg-hw-espresso/15 lg:col-span-2"
        />
      </header>

      <section
        aria-label="Saved hats"
        className={`${CONTAINER} pb-[clamp(36px,4vw,80px)]`}
      >
        {count > 0 ? (
          <div className="grid grid-cols-1 gap-x-[clamp(12px,1.6vw,32px)] gap-y-[clamp(40px,4vw,80px)] min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {saved.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <EmptyWishlist />
        )}
      </section>

      <section
        aria-label="Bespoke"
        className={`${CONTAINER} pb-[clamp(64px,8vw,150px)]`}
      >
        <div
          data-reveal
          className="grid items-center gap-8 px-[clamp(24px,5vw,96px)] py-[clamp(40px,5vw,96px)] text-hw-bone hw-panel-gradient md:grid-cols-[1.3fr_auto]"
        >
          <div className="flex flex-col gap-4">
            <Eyebrow className="!text-hw-sand">Commissions</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(32px,3.4vw,64px)] font-normal leading-[1.05] text-hw-bone">
              Can&rsquo;t Decide?
            </h2>
            <p className="m-0 max-w-[52ch] text-[clamp(15px,1vw,19px)] leading-relaxed text-hw-sand">
              Bring your wishlist to the studio. We will try each hat on with
              you and guide the proportion, felt, and finer details.
            </p>
          </div>
          <ArrowPill to={APPOINTMENT_URL} label="Book an Appointment" />
        </div>
      </section>
    </div>
  );
}

function EmptyWishlist() {
  return (
    <div
      data-intro="fade"
      className="flex flex-col items-center gap-[clamp(18px,1.6vw,28px)] border border-hw-espresso/10 bg-hw-linen px-6 py-[clamp(56px,7vw,130px)] text-center"
    >
      <svg
        aria-hidden
        viewBox="0 0 28 28"
        className="w-[clamp(40px,3vw,56px)] text-hw-copper"
        fill="none"
      >
        <path
          d="M14.7233 24.2783C14.3267 24.4183 13.6733 24.4183 13.2767 24.2783C9.89333 23.1233 2.33333 18.305 2.33333 10.1383C2.33333 6.53333 5.23833 3.61667 8.82 3.61667C10.9433 3.61667 12.8217 4.64333 14 6.23C15.1783 4.64333 17.0683 3.61667 19.18 3.61667C22.7617 3.61667 25.6667 6.53333 25.6667 10.1383C25.6667 18.305 18.1067 23.1233 14.7233 24.2783Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h2 className="m-0 font-display text-[clamp(30px,2.6vw,48px)] font-normal leading-[1.1] text-hw-espresso">
        Nothing saved just yet.
      </h2>
      <p className="m-0 max-w-[44ch] text-[clamp(15px,1vw,18px)] leading-[1.6] text-hw-taupe">
        Tap the heart on any hat in the collection to keep it here.
      </p>
      <ArrowPill to="/collections/all" label="Explore the Collection" />
    </div>
  );
}

const WISHLIST_PRODUCT_QUERY = `#graphql
  query WishlistProduct(
    $country: CountryCode
    $language: LanguageCode
    $handle: String!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...ShopProduct
    }
  }
  ${SHOP_PRODUCT_FRAGMENT}
` as const;
