import type { MouseEvent } from "react";

/**
 * Spread onto every <video>: hides the browser's download button and blocks the
 * right-click "Save video as" menu, picture-in-picture and casting. A deterrent only:
 * anything a browser can play can still be saved with developer tools.
 */
export const noDownload = {
  controlsList: "nodownload noremoteplayback",
  disablePictureInPicture: true,
  disableRemotePlayback: true,
  onContextMenu: (e: MouseEvent<HTMLVideoElement>) => e.preventDefault(),
} as const;
