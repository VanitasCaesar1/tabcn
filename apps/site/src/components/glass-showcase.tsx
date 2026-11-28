import { glassMedia } from '@/lib/components';
import { LivePhone } from './live-phone';
import { DesignPhone } from './phone';

const NO_SETTINGS = {};

// The glass page's opening: the same screen three times. Recorded on an iPhone, where Apple draws
// the controls; recorded on Android, where this package's glass does; and the example app's web
// build running in the page, where PanelUI's controls do.
export function GlassShowcase() {
  const iphone = { title: glassMedia.title, ...glassMedia.ios };
  const { video, poster } = glassMedia.android;
  return (
    <div className="flex flex-wrap justify-center gap-x-5 gap-y-8 rounded-[24px] bg-surface px-4 py-8 shadow-raised sm:px-8">
      <figure className="flex flex-col items-center gap-3">
        <DesignPhone media={iphone} className="w-[188px]" />
        <figcaption className="text-center text-[13px] text-muted">
          <span className="font-medium text-foreground">iPhone</span> · Apple&rsquo;s glass
        </figcaption>
      </figure>
      {video ? (
        <figure className="flex flex-col items-center gap-3">
          {/* A plain rounded frame: the iPhone frame would misdescribe an Android screen. */}
          <div className="w-[188px] overflow-hidden rounded-[30px] bg-[#0b0b0c] p-[6px] shadow-raised">
            <video
              src={video}
              poster={poster ?? undefined}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Android recording of the glass controls demo"
              className="block aspect-[590/1312] w-full rounded-[24px] bg-black object-cover"
            />
          </div>
          <figcaption className="text-center text-[13px] text-muted">
            <span className="font-medium text-foreground">Android</span> · this package&rsquo;s
            glass
          </figcaption>
        </figure>
      ) : null}
      {glassMedia.preview ? (
        <figure className="flex flex-col items-center gap-3">
          <LivePhone
            media={iphone}
            preview={glassMedia.preview}
            settings={NO_SETTINGS}
            rtl={false}
            className="w-[188px]"
          />
          <figcaption className="text-center text-[13px] text-muted">
            <span className="font-medium text-foreground">Live here</span> · PanelUI&rsquo;s
            controls
          </figcaption>
        </figure>
      ) : null}
    </div>
  );
}
