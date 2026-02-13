import Image from "next/image";

import '@vidstack/react/player/styles/default/theme.css';
import '@vidstack/react/player/styles/default/layouts/audio.css';
import '@vidstack/react/player/styles/default/layouts/video.css';

import { CaptionButton, MediaPlayer, MediaProvider, Poster, ToggleButton, Track } from "@vidstack/react"
import { Thumbnail } from "@vidstack/react";
import poster from "../../public/file.svg"
import { DefaultAudioLayout, DefaultVideoLayout, defaultLayoutIcons } from '@vidstack/react/player/layouts/default';
import { ClosedCaptionsIcon, ClosedCaptionsOnIcon, ThumbsDownIcon, ThumbsUpIcon } from "@vidstack/react/icons";


export default function Home() {
  const textTracks = ["360p", "480p", "720p", "1080p"]
  return (
    <div className="h-screen w-full " >
      <MediaPlayer
        src=' http://192.168.1.39:8080/output.m3u8'
        viewType='video'
        streamType='on-demand'
        logLevel='warn'
        crossOrigin
        playsInline
        
        title='Classroom of Elite - Ep 1'

      >

        {/* <ToggleButton
            className="group ring-sky-400 absolute z-40 right-44  bottom-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md outline-none ring-inset hover:bg-white/20 data-[focus]:ring-4"
            aria-label="Like video"
          >
            <ThumbsUpIcon className="w-8 h-8 hidden group-data-[pressed]:block" />
            <ThumbsDownIcon className="w-8 h-8 group-data-[pressed]:hidden" />
          </ToggleButton> */}
        <MediaProvider>
          <Poster className="vds-poster" />
          {/* {textTracks.map(track => (
      <Track  {...track} key={track.src} />
    ))} */}


          {/* <CaptionButton className="group ring-sky-400 relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md outline-none ring-inset hover:bg-white/20 data-[focus]:ring-4">
            <ClosedCaptionsOnIcon className="w-8 h-8 hidden group-data-[active]:block" />
            <ClosedCaptionsIcon className="w-8 h-8 group-data-[active]:hidden" />
          </CaptionButton> */}
          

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
