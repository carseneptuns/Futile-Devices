
import { Link } from 'react-router-dom'

export default function CastCard({ member, index = 0, headingLevel: Heading = 'h3' }) {
  const rotations = ['-rotate-2', 'rotate-2', '-rotate-1']

  return (
    <article className="group relative">

      {/* Photo */}
      <Link
        to={`/cast/${member.slug}`}
        aria-label={`Discover ${member.actor_name}`}
        className="block"
      >
        <div className={`relative mx-auto w-[94%] ${rotations[index % 3]} transition-transform duration-700 ease-out group-hover:rotate-0 group-hover:scale-[1.025]`}>

          {/* Photo frame */}
          <div className="bg-[#FFF9DC] p-3 pb-12 shadow-[0_18px_35px_-18px_rgba(22,79,156,0.35)] sm:p-4 sm:pb-14">

            <div className="relative overflow-hidden bg-[#164F9C]/10">
              <img
                src={member.profile_image}
                alt={member.actor_name}
                width="900"
                height="1200"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
            </div>

            {/* Handwritten-style caption */}
            <p className="absolute inset-x-0 bottom-4 text-center font-serif text-sm italic text-[#164F9C]/80 sm:bottom-5">
              A face from the summer
            </p>
          </div>

          {/* Photo number */}
          <span className="absolute -left-4 -top-5 flex size-11 items-center justify-center rounded-full border border-[#164F9C]/50 bg-[#F3E64D] font-serif text-sm italic">
            0{index + 1}
          </span>
        </div>
      </Link>

      {/* Information */}
      <div className="mt-9 px-2">
        <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.3em] text-[#164F9C]/60">
          The character
        </p>

        <div className="flex items-start justify-between gap-3">
          <div>
            <Heading className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {member.actor_name}
            </Heading>

            <p className="mt-2 font-serif text-lg italic text-[#164F9C]/75">
              as {member.character_name}
            </p>
          </div>

          <Link
            to={`/cast/${member.slug}`}
            aria-label={`Read more about ${member.actor_name}`}
            className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-[#164F9C]/50 transition-all duration-300 hover:bg-[#164F9C] hover:text-[#F3E64D]"
          >
            <span className="text-xl">↗</span>
          </Link>
        </div>

        <div className="mt-6 h-px w-full bg-[#164F9C]/25 transition-all duration-500 group-hover:bg-[#164F9C]" />
      </div>
    </article>
  )
}
