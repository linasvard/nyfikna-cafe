import Checkerboard from '../ui/Checkerboard';
import Icon from '../ui/Icon';
import Photo from '../ui/Photo';
import Stamp from '../ui/Stamp';
import { frame, primary, eyebrow } from '../../styles';
import { menuPath } from '../../data/site';

const Hero = () => {
  return (
    <>
      <section aria-labelledby="hero-title" className="bg-honey">
        <div
          className={`${frame} grid items-center gap-10 pt-12 pb-15 sm:pt-14 sm:pb-16 md:grid-cols-[0.92fr_1fr] lg:gap-15 lg:pt-16 lg:pb-17`}>
          <div>
            <p
              className={`${eyebrow} mb-5 flex items-center gap-2.5 text-rust`}>
              <Icon name="spark" size={16} /> Ditt kvarterscafé i Vasastan
            </p>
            <h1
              id="hero-title"
              className="max-w-[9ch] font-display text-[clamp(3.5rem,6.4vw,6.25rem)] leading-[0.95] font-semibold tracking-[-0.058em]">
              Fika för <em className="font-medium text-rust">nyfikna.</em>
            </h1>
            <p className="mt-6 max-w-[34ch] text-base leading-relaxed text-brown sm:text-lg">
              Nybakat, nybryggt och alltid plats för en stund till. Välkommen in
              på en fika hos Nyfikna.
            </p>
            <a href={menuPath} className={`${primary} mt-7`}>
              Upptäck menyn <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="relative">
            <Photo
              image="hero"
              alt="Nybryggd flat white och kardemummabulle på ett solbelyst träbord"
              eager
              className="aspect-[1.34] rounded-[18px] bg-[#d4a66e]"
            />
            <Stamp />
          </div>
        </div>
      </section>

      <Checkerboard />
    </>
  );
};

export default Hero;
