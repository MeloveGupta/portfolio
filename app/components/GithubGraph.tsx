"use client";

import { GitHubCalendar } from "react-github-calendar";
import { useEffect, useState } from "react";

export function GithubGraph({ username }: { username: string }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="w-full flex justify-center py-2 overflow-hidden">
            <div className="flex justify-center text-xs scale-[0.72] sm:scale-100 origin-center">
                <GitHubCalendar
                    username={username}
                    colorScheme="dark"
                    blockSize={12}
                    blockMargin={4}
                    fontSize={14}
                />
            </div>
        </div>
    );
}
