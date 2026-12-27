"use client";

import { getAvatarUrl } from "@/lib/smoothui-data";
import { somePeople } from "@/lib/smoothui-data/people";
import FigmaComment from "./index";

const [PERSON] = somePeople(1, 11);

export interface FigmaCommentDemoProps {
  authorName?: string;
  avatarAlt?: string;
  avatarUrl?: string;
  message?: string;
  timestamp?: string;
  width?: number;
}

export function FigmaCommentDemo({
  authorName = PERSON.name,
  avatarAlt = PERSON.name,
  avatarUrl = getAvatarUrl(PERSON.avatar),
  message = "What happens if we adjust this to handle a light and dark mode? I'm not sure if we're ready to handle...",
  timestamp = "Just now",
  width = 200,
}: FigmaCommentDemoProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center p-8">
      <FigmaComment
        authorName={authorName}
        avatarAlt={avatarAlt}
        avatarUrl={avatarUrl}
        className="size-8"
        message={message}
        timestamp={timestamp}
        width={width}
      />
    </div>
  );
}
