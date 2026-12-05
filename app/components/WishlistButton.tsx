import {useWishlist} from '~/lib/wishlist';

/** The header's heart outline (public/assets/icon-heart.svg), fillable. */
export function HeartIcon({
  filled,
  className = '',
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 28"
      className={`shrink-0 overflow-visible ${className}`}
    >
      <path
        d="M14.7233 24.2783C14.3267 24.4183 13.6733 24.4183 13.2767 24.2783C9.89333 23.1233 2.33333 18.305 2.33333 10.1383C2.33333 6.53333 5.23833 3.61667 8.82 3.61667C10.9433 3.61667 12.8217 4.64333 14 6.23C15.1783 4.64333 17.0683 3.61667 19.18 3.61667C22.7617 3.61667 25.6667 6.53333 25.6667 10.1383C25.6667 18.305 18.1067 23.1233 14.7233 24.2783Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`origin-center transition-[fill,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          filled ? 'scale-100 fill-current' : 'scale-95 fill-transparent'
        }`}
      />
    </svg>
  );
}

/**
 * Save / unsave a hat. `square` sits beside the card's button (same height,
 * outlined); `inline` is the text link on the product page.
 */
export function WishlistButton({
  handle,
  title,
  variant = 'square',
}: {
  handle: string;
  title: string;
  variant?: 'square' | 'inline';
}) {
  const {has, toggle} = useWishlist();
  const saved = has(handle);
  const label = saved
    ? `Remove ${title} from wishlist`
    : `Save ${title} to wishlist`;

  if (variant === 'inline') {
    return (
      <button
        type="button"
        onClick={() => toggle(handle)}
        aria-pressed={saved}
        aria-label={label}
        className="group flex h-[clamp(50px,3.2vw,58px)] w-full cursor-pointer items-center justify-center gap-3 border border-hw-espresso/30 bg-transparent font-grotesk text-[13px] font-medium uppercase tracking-[0.18em] text-hw-espresso transition-colors duration-500 hover:border-hw-espresso"
      >
        <HeartIcon
          filled={saved}
          className="size-[18px] text-hw-copper transition-transform duration-500 group-active:scale-90"
        />
        {saved ? 'Saved to Wishlist' : 'Save to Wishlist'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggle(handle)}
      aria-pressed={saved}
      aria-label={label}
      title={saved ? 'Remove from wishlist' : 'Save to wishlist'}
      className={`group flex aspect-square h-[clamp(44px,2.8vw,52px)] shrink-0 cursor-pointer items-center justify-center border p-0 transition-[background-color,border-color,color] duration-500 active:scale-95 ${
        saved
          ? 'border-hw-copper bg-hw-copper text-hw-bone hover:bg-transparent hover:text-hw-copper'
          : 'border-hw-espresso/30 bg-transparent text-hw-espresso hover:border-hw-espresso'
      }`}
    >
      <HeartIcon filled={saved} className="size-[42%]" />
    </button>
  );
}
