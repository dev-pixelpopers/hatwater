import {useState} from 'react';

const VALUES = [
  {
    title: 'Fitted to the Individual',
    copy: 'Each hat is fitted to its wearer and shaped around head shape, proportion, and the way it will be worn.',
    image: '/assets/story-2.png',
  },
  {
    title: 'Honest Materials',
    copy: 'Premium fur felt, from refined rabbit-and-beaver blends to pure beaver — chosen for texture, character, and the way it holds a shape.',
    image: '/assets/gallery-11.png',
  },
  {
    title: 'Built to Be Worn',
    copy: 'Western hats for the ranch, the coast, and the city — made to be lived in every day.',
    image: '/assets/story-3.png',
  },
  {
    title: 'California at Heart',
    copy: 'Rooted in California’s ranching traditions and vaquero culture, and shaped through a distinctly Californian point of view.',
    image: '/assets/story-1.png',
  },
];

/**
 * Atelier values. Above 1024px they are expanding panels: hover, focus or
 * click one and it widens to reveal its story. At 1024px and below they are
 * static cards in a grid, each showing its image, title and copy.
 */
export function AtelierValues() {
  const [active, setActive] = useState(0);

  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-[clamp(8px,0.8vw,14px)] p-0 sm:grid-cols-2 min-[1025px]:flex min-[1025px]:h-[min(72vh,760px)] min-[1025px]:flex-row">
      {VALUES.map((value, index) => {
        const open = index === active;
        return (
          <li
            key={value.title}
            data-reveal
            className="relative min-h-0 min-w-0 overflow-hidden bg-hw-espresso transition-[flex-grow,height] duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] aspect-[4/3] sm:aspect-[4/5] min-[1025px]:aspect-auto min-[1025px]:basis-0"
            data-open={open}
            style={{flexGrow: open ? 2.6 : 1}}
            onMouseEnter={() => setActive(index)}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="group absolute inset-0 flex size-full cursor-default flex-col min-[1025px]:cursor-pointer justify-end border-0 bg-transparent p-[clamp(18px,1.8vw,34px)] text-left text-hw-bone"
            >
              <img
                src={value.image}
                alt=""
                loading="lazy"
                className={`absolute inset-0 size-full object-cover transition-[scale,filter] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? 'scale-100 grayscale-0' : 'min-[1025px]:scale-110 min-[1025px]:grayscale'
                }`}
              />
              <span
                aria-hidden
                className={`absolute inset-0 bg-gradient-to-t from-hw-espresso via-hw-espresso/40 to-hw-espresso/10 transition-opacity duration-700 ${
                  open ? 'opacity-90' : 'opacity-90 min-[1025px]:opacity-100'
                }`}
              />
              <span className="relative flex items-baseline gap-4">
                <span className="font-grotesk text-[clamp(12px,0.8vw,15px)] font-medium tracking-[0.16em] text-hw-copper">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-[clamp(26px,2.2vw,42px)] leading-[1.05]">
                  {value.title}
                </span>
              </span>
              <span
                className={`relative grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                  open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-100 min-[1025px]:grid-rows-[0fr] min-[1025px]:opacity-0'
                }`}
              >
                <span className="overflow-hidden">
                  <span className="block max-w-[38ch] pt-[clamp(10px,1vw,18px)] font-grotesk text-[clamp(15px,1vw,19px)] leading-[1.6] text-hw-sand">
                    {value.copy}
                  </span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
