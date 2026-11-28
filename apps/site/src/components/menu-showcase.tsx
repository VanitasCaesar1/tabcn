import { menuMedia } from '@/lib/components';
import { LivePhone } from './live-phone';
import { DesignPhone } from './phone';

const NO_SETTINGS = {};

// The menu page's opening: the same screen twice. On the left, recorded on an iPhone, where
// Apple's menu draws it; on the right, the example app's web build running in the page, where
// PanelUI's menu does. Without a web build the recording stands alone.
export function MenuShowcase() {
  const iphone = { title: menuMedia.title, video: menuMedia.video, poster: menuMedia.poster };
  return (
    <div className="flex flex-wrap justify-center gap-x-10 gap-y-8 rounded-[24px] bg-surface px-4 py-8 shadow-raised sm:px-8">
      <figure className="flex flex-col items-center gap-3">
        <DesignPhone media={iphone} className="w-[240px]" />
        <figcaption className="text-center text-[13px] text-muted">
          <span className="font-medium text-foreground">iPhone</span> · Apple&rsquo;s menu
        </figcaption>
      </figure>
      {menuMedia.preview ? (
        <figure className="flex flex-col items-center gap-3">
          <LivePhone
            media={iphone}
            preview={menuMedia.preview}
            settings={NO_SETTINGS}
            rtl={false}
            className="w-[240px]"
          />
          <figcaption className="text-center text-[13px] text-muted">
            <span className="font-medium text-foreground">Live here</span> · PanelUI&rsquo;s menu
          </figcaption>
        </figure>
      ) : null}
    </div>
  );
}
