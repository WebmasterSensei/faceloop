"use client";
import { supabase } from "@/lib/supabaseClient";
import { formatNumber } from "@/utils/formatNumber";
import { Heart, MessageCircle, Share2, ThumbsUp } from "lucide-react";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export default function PostComponents() {
  const [posts, setPosts] = useState<any[]>([]);
  const fetchPosts = async () => {
    const { data, error } = await supabase.from("posts").select("*");
    if (error) console.error("Error fetching users:", error);
    else setPosts(data || []);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <>
      {posts.length === 0 ? (
        <LoadingPosts />
      ) : (
        <>
          <Posts posts={posts} />
        </>
      )}
    </>
  );
}

const LoadingPosts = () => (
  <div className="space-y-4 p-4">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4 animate-pulse"
      >
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-32 bg-gray-300 dark:bg-gray-700 rounded" />
            <div className="h-2 w-20 bg-gray-200 dark:bg-gray-600 rounded" />
          </div>
        </div>

        {/* Content */}
        <div className="mt-4 space-y-2">
          <div className="h-3 w-full bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 w-5/6 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 w-3/4 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>

        {/* Actions */}
        <div className="mt-4 flex justify-around border-t border-gray-200 dark:border-gray-700 pt-3">
          <div className="h-3 w-12 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 w-16 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 w-12 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>
      </div>
    ))}
  </div>
);

const Posts = ({ posts }: { posts: any[] }) => {
  return (
    <>
      {posts.map((post: any) => (
        <div
          key={post.id}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow mb-2"
        >
          <div className="p-4 flex gap-3">
            {/* Avatar */}
            <img
              src={
                post.avatar_url ||
                "https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg"
              }
              alt={post.name}
              className="w-10 h-10 rounded-full object-cover"
            />

            {/* Content */}
            <div className="flex-1">
              <div className="flex justify-between">
                <div className="flex items-center inline-block">
                  <p className="font-semibold">{post.name}</p>
                  <p className="text-[12px] text-gray-500 dark:text-gray-400">
                    {dayjs(post.created_at).fromNow()}
                  </p>
                </div>
                <button className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <p className=" px-4 mb-1">{post.posts}</p>
          <img src="https://4kwallpapers.com/images/wallpapers/sung-jinwoo-8k-3840x2160-14673.jpg" alt="kanding" />

          {(post.likes > 0 || post.comments > 0 || post.shares > 0) && (
            <div className="px-4 pb-2 flex items-center mt-3 justify-between text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1">
                {post.likes > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="flex items-center -space-x-1">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center">
                        <Heart className="w-4 h-4 fill-black dark:text-white dark:fill-white" />
                      </div>
                    </div>
                    <span className="hover:underline cursor-pointer">
                      {formatNumber(post.likes)} likes
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3">
                {post.comments > 0 && (
                  <span className="hover:underline cursor-pointer">
                    {formatNumber(post.comments)} comments
                  </span>
                )}
                {post.shares > 0 && (
                  <span className="hover:underline cursor-pointer">
                    {formatNumber(post.shares)} shares
                  </span>
                )}
              </div>
            </div>
          )}

          <div className="flex justify-around border-t border-gray-200 dark:border-gray-700 py-2 text-gray-600 dark:text-gray-300">
            <button className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
              <Heart className="w-4 h-4" /> Like
            </button>
            <button className="flex items-center gap-1  cursor-pointer hover:text-blue-600">
              <MessageCircle className="w-4 h-4" /> Comment
            </button>
          </div>
        </div>
      ))}
    </>
  );
};
