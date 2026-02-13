import Image from "next/image";

import "@vidstack/react/player/styles/default/theme.css";
import "@vidstack/react/player/styles/default/layouts/audio.css";
import "@vidstack/react/player/styles/default/layouts/video.css";

import {
  CaptionButton,
  MediaPlayer,
  MediaProvider,
  Poster,
  ToggleButton,
  Track,
} from "@vidstack/react";
import { Thumbnail } from "@vidstack/react";
import poster from "../../public/file.svg";
import {
  DefaultAudioLayout,
  DefaultVideoLayout,
  defaultLayoutIcons,
} from "@vidstack/react/player/layouts/default";
import {
  ClosedCaptionsIcon,
  ClosedCaptionsOnIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from "@vidstack/react/icons";

export default function Home() {
  const textTracks = ["360p", "480p", "720p", "1080p"];
  return (
    <div className="h-screen w-full ">
      <MediaPlayer
        src="http://localhost:8080/output.m3u8"
        viewType="video"
        streamType="on-demand"
        logLevel="warn"
        crossOrigin
        playsInline
        title="Classroom of Elite - Ep 1"
      >
        <MediaProvider>
          <Poster className="vds-poster" />
        </MediaProvider>
        <DefaultVideoLayout
          thumbnails="/thumbnails/thumbnails.vtt"
          icons={defaultLayoutIcons}
          colorScheme="system"
        />
      </MediaPlayer>
    </div>
  );
}
