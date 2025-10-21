"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useGetBlogById, useDeleteBlog } from "../../../api/reactQueryApi";

const BlogDetail = () => {
  const params = useParams();
  const router = useRouter();
  const blogId = params.id as string;
  
  const { data: blog, isLoading, error } = useGetBlogById(blogId);
  const { mutate: deleteBlog, isPending: isDeleting } = useDeleteBlog();

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this blog? This action cannot be undone.")) {
      deleteBlog(blogId, {
        onSuccess: () => {
          alert("Blog deleted successfully!");
          router.push("/blog");
        },
        onError: (error: any) => {
          alert(error?.response?.data?.message || "Failed to delete blog");
        },
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/4 mb-8"></div>
            <div className="h-64 bg-gray-300 rounded mb-6"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <strong>Error:</strong> {error.message}
          </div>
          <Link
            href="/blog"
            className="inline-block mt-4 text-indigo-600 hover:text-indigo-800"
          >
            ← Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Blog Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The blog you're looking for doesn't exist or you don't have permission to view it.
          </p>
          <Link
            href="/blog"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <Link
              href="/blog"
              className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-2"
            >
              ← Back to Blogs
            </Link>
            
            <div className="flex gap-3">
              <Link
                href={`/write?edit=${blog._id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm"
              >
                ✏️ Edit
              </Link>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition disabled:opacity-50 text-sm"
              >
                {isDeleting ? "Deleting..." : "🗑️ Delete"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <div className="max-w-4xl mx-auto p-6">
        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          {/* Cover Image */}
          {blog.coverImage && (
            <div className="h-64 sm:h-80 bg-gray-200 dark:bg-gray-700 overflow-hidden">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Blog Header */}
          <div className="p-8">
            {/* Status and Reading Time */}
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  blog.status === "published"
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                }`}
              >
                {blog.status === "published" ? "📢 Published" : "📝 Draft"}
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                {blog.readingTimeMin} min read
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                {new Date(blog.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
              {blog.title}
            </h1>

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-sm rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Excerpt */}
            {blog.excerpt && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-8">
                <p className="text-lg text-gray-700 dark:text-gray-300 italic">
                  {blog.excerpt}
                </p>
              </div>
            )}

            {/* Body Content */}
            <div 
              className="prose prose-lg max-w-none dark:prose-invert
                        prose-headings:text-gray-800 dark:prose-headings:text-white
                        prose-p:text-gray-700 dark:prose-p:text-gray-300
                        prose-strong:text-gray-800 dark:prose-strong:text-white
                        prose-a:text-indigo-600 dark:prose-a:text-indigo-400
                        prose-blockquote:border-indigo-600 prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-gray-700"
              dangerouslySetInnerHTML={{ __html: blog.body }}
            />
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-8 bg-gray-50 dark:bg-gray-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Last updated: {new Date(blog.updatedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => window.print()}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 flex items-center gap-2"
                >
                  🖨️ Print
                </button>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 flex items-center gap-2"
                >
                  ↑ Top
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogDetail;