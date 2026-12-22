import { frame, heading, eyebrow } from '../../styles';
import Icon from '../ui/Icon';
import Photo from '../ui/Photo';

const Story = () => {
  return (
    <section
      id="var-historia"
      aria-labelledby="story-title"
      className="bg-peach py-14 sm:py-18">
      <div
        className={`${frame} grid items-center gap-9 md:grid-cols-2 lg:gap-20`}>
        <Photo
          image="story"
          alt="En barista förbereder kaffe vid disken i ett soligt kvarterscafé"
          className="aspect-[1.38] rounded-[18px]"
        />
        <div>
          <p className={`${eyebrow} mb-4 flex items-center gap-2.5`}>
            <Icon name="spark" size={15} /> Vår historia
          </p>
          <h2 id="story-title" className={heading}>
            En plats att dröja kvar på.
          </h2>
          <p className="mt-5 max-w-[41ch] text-base leading-relaxed">
            Nyfikna började med en enkel idé: att skapa ett ställe där en snabb
            kaffe lätt får bli en lång fika. Ett andra vardagsrum, mitt i
            Vasastan.
          </p>
          <p className="mt-3 max-w-[41ch] text-base leading-relaxed">
            Här snurrar vi bullar för hand, brygger kaffe med omsorg och låter
            doften från ugnen sköta resten.
          </p>
          <a
            href="#besok"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-5">
            Kom förbi <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Story;
