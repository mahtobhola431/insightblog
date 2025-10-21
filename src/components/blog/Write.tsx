// "use client";

// import React, { useState } from "react";
// import { Editor } from "@tinymce/tinymce-react";
// import { useRouter } from "next/navigation";
// import { useCreateBlog, useGenerateSuggestions } from "../../api/reactQueryApi";

// // Define TypeScript interfaces
// interface BlogPayload {
//   title: string;
//   body: string;
//   tags: string[];
//   status: "draft" | "published";
//   coverImage?: string;
// }

// interface AISuggestions {
//   titles: string[];
//   excerpt: string;
//   tags: string[];
// }

// const WriteBlog = () => {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [tags, setTags] = useState<string[]>([]);
//   const [coverImage, setCoverImage] = useState("");
//   const [status, setStatus] = useState<"draft" | "published">("published");
//   const [showTagInput, setShowTagInput] = useState(false);
//   const [customTag, setCustomTag] = useState("");

//   const router = useRouter();

//   const { mutate: createBlog, isPending: createLoading } = useCreateBlog();
//   const { mutate: generateSuggestions, isPending: suggestionLoading } = useGenerateSuggestions();

//   // Generate AI suggestions
//   const handleGenerateSuggestions = () => {
//     if (!content.trim()) {
//       alert("Please write blog content first to generate suggestions");
//       return;
//     }

//     generateSuggestions(content, {
//       onSuccess: (data: AISuggestions) => {
//         if (data.titles && data.titles.length > 0) {
//           setTitle(data.titles[0]);
//         }
//         if (data.tags && data.tags.length > 0) {
//           setTags(data.tags);
//         }
//         alert("✅ AI suggestions generated successfully!");
//       },
//       onError: (err: any) => {
//         console.error(err);
//         alert(err?.response?.data?.message || "Failed to generate suggestions");
//       },
//     });
//   };

//   // Add custom tag
//   const handleAddTag = () => {
//     if (customTag.trim() && !tags.includes(customTag.trim())) {
//       setTags([...tags, customTag.trim()]);
//       setCustomTag("");
//       setShowTagInput(false);
//     }
//   };

//   // Remove tag
//   const handleRemoveTag = (tagToRemove: string) => {
//     setTags(tags.filter(tag => tag !== tagToRemove));
//   };

//   // Publish blog
//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!title.trim() || !content.trim()) {
//       alert("Please fill out both title and content");
//       return;
//     }

//     const payload: BlogPayload = {
//       title: title.trim(),
//       body: content,
//       tags,
//       status,
//       ...(coverImage && { coverImage: coverImage.trim() }),
//     };

//     createBlog(payload, {
//       onSuccess: () => {
//         alert("🚀 Blog published successfully!");
//         router.push("/blogs");
//       },
//       onError: (err: any) => {
//         console.error(err);
//         alert(err?.response?.data?.message || "Something went wrong while publishing");
//       },
//     });
//   };

//   return (
//     <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900">
//       <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
//         <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">✍️ Write a Blog</h1>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           {/* Title Input */}
//           <div>
//             <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
//               Blog Title
//             </label>
//             <input
//               type="text"
//               placeholder="Enter blog title..."
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500"
//               required
//             />
//           </div>

//           {/* Cover Image Input */}
//           <div>
//             <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
//               Cover Image URL (Optional)
//             </label>
//             <input
//               type="url"
//               placeholder="https://example.com/image.jpg"
//               value={coverImage}
//               onChange={(e) => setCoverImage(e.target.value)}
//               className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>

//           {/* Status Selector */}
//           <div>
//             <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
//               Status
//             </label>
//             <select
//               value={status}
//               onChange={(e) => setStatus(e.target.value as "draft" | "published")}
//               className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500"
//             >
//               <option value="published">Published</option>
//               <option value="draft">Draft</option>
//             </select>
//           </div>

//           {/* Tags Section */}
//           <div>
//             <div className="flex items-center justify-between mb-2">
//               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
//                 Tags
//               </label>
//               <button
//                 type="button"
//                 onClick={() => setShowTagInput(!showTagInput)}
//                 className="text-sm text-indigo-600 hover:text-indigo-500"
//               >
//                 {showTagInput ? "Cancel" : "+ Add Custom Tag"}
//               </button>
//             </div>

//             {showTagInput && (
//               <div className="flex gap-2 mb-3">
//                 <input
//                   type="text"
//                   placeholder="Enter custom tag..."
//                   value={customTag}
//                   onChange={(e) => setCustomTag(e.target.value)}
//                   className="flex-1 p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100"
//                 />
//                 <button
//                   type="button"
//                   onClick={handleAddTag}
//                   className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
//                 >
//                   Add
//                 </button>
//               </div>
//             )}

//             {tags.length > 0 && (
//               <div className="flex flex-wrap gap-2 mt-2">
//                 {tags.map((tag, index) => (
//                   <span
//                     key={index}
//                     className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
//                   >
//                     {tag}
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveTag(tag)}
//                       className="ml-2 hover:text-red-600"
//                     >
//                       ×
//                     </button>
//                   </span>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Editor */}
//           <div>
//             <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
//               Blog Content
//             </label>
//             <Editor
//               apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
//               value={content}
//               init={{
//                 height: 500,
//                 menubar: true,
//                 plugins:
//                   "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount",
//                 toolbar:
//                   "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
//                 content_style: "body { font-family:Inter,Arial,sans-serif; font-size:16px; }",
//               }}
//               onEditorChange={(newValue) => setContent(newValue)}
//             />
//           </div>

//           {/* Action Buttons */}
//           <div className="flex gap-2">
//             <button
//               type="button"
//               onClick={handleGenerateSuggestions}
//               disabled={suggestionLoading}
//               className="flex-1 py-3 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
//             >
//               {suggestionLoading ? (
//                 <>
//                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                   Generating...
//                 </>
//               ) : (
//                 "Generate AI Suggestions"
//               )}
//             </button>

//             <button
//               type="submit"
//               disabled={createLoading}
//               className="flex-1 py-3 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
//             >
//               {createLoading ? (
//                 <>
//                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                   Publishing...
//                 </>
//               ) : (
//                 "Publish Blog 🚀"
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default WriteBlog;


"use client";

import React, { useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { useRouter } from "next/navigation";
import { useCreateBlog, useGenerateSuggestions, BlogPayload, AISuggestions } from "../../api/reactQueryApi";

const WriteBlog = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [coverImage, setCoverImage] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [showTagInput, setShowTagInput] = useState(false);
  const [customTag, setCustomTag] = useState("");
  const [message, setMessage] = useState("");

  const router = useRouter();
  const { mutate: createBlog, isPending: createLoading } = useCreateBlog();
  const { mutate: generateSuggestions, isPending: suggestionLoading } = useGenerateSuggestions();

  // Generate AI suggestions
  const handleGenerateSuggestions = () => {
    if (!content.trim()) {
      alert("Please write blog content first to generate suggestions");
      return;
    }

    setMessage("Generating suggestions...");
    generateSuggestions(content, {
      onSuccess: (data: AISuggestions) => {
        if (data.titles && data.titles.length > 0) {
          setTitle(data.titles[0]);
        }
        if (data.tags && data.tags.length > 0) {
          setTags(data.tags);
        }
        if (data.note) {
          setMessage(data.note);
        } else {
          setMessage("✅ Suggestions generated successfully!");
        }
        
        // Auto-hide success message after 3 seconds
        if (!data.fallback) {
          setTimeout(() => setMessage(""), 3000);
        }
      },
      onError: (err: any) => {
        const errorMessage = err?.response?.data?.message || "Failed to generate suggestions";
        setMessage(`⚠️ ${errorMessage}`);
        
        // Generate basic fallback suggestions
        const words = content.split(/\s+/).filter(word => word.length > 3).slice(0, 5);
        if (words.length > 0) {
          setTitle(words.join(' ').slice(0, 60));
          setTags(['blog', 'writing', ...words.slice(0, 3)]);
        }
      },
    });
  };

  // Add custom tag
  const handleAddTag = () => {
    if (customTag.trim() && !tags.includes(customTag.trim())) {
      setTags([...tags, customTag.trim()]);
      setCustomTag("");
      setShowTagInput(false);
    }
  };

  // Remove tag
  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  // Publish blog
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill out both title and content");
      return;
    }

    const payload: BlogPayload = {
      title: title.trim(),
      body: content,
      tags,
      status,
      ...(coverImage && { coverImage: coverImage.trim() }),
    };

    createBlog(payload, {
      onSuccess: () => {
        alert("🚀 Blog published successfully!");
        router.push("/blog");
      },
      onError: (err: any) => {
        console.error(err);
        alert(err?.response?.data?.message || "Something went wrong while publishing");
      },
    });
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">✍️ Write a Blog</h1>

        {message && (
          <div className={`mb-4 p-3 rounded-md ${
            message.includes('✅') 
              ? 'bg-green-100 text-green-700 border border-green-200' 
              : message.includes('⚠️') 
              ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
              : 'bg-blue-100 text-blue-700 border border-blue-200'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title Input */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Blog Title *
            </label>
            <input
              type="text"
              placeholder="Enter blog title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Cover Image Input */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Cover Image URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Status Selector */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as "draft" | "published")}
              className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          {/* Tags Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Tags {tags.length > 0 && `(${tags.length})`}
              </label>
              <button
                type="button"
                onClick={() => setShowTagInput(!showTagInput)}
                className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                {showTagInput ? "Cancel" : "+ Add Custom Tag"}
              </button>
            </div>

            {showTagInput && (
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  placeholder="Enter custom tag..."
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  className="flex-1 p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
                >
                  Add
                </button>
              </div>
            )}

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-2 hover:text-red-600 text-lg leading-none"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Editor */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Blog Content *
            </label>
            <Editor
              apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
              value={content}
              init={{
                height: 500,
                menubar: true,
                plugins:
                  "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount",
                toolbar:
                  "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
                content_style: "body { font-family:Inter,Arial,sans-serif; font-size:16px; }",
              }}
              onEditorChange={(newValue) => setContent(newValue)}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleGenerateSuggestions}
              disabled={suggestionLoading}
              className="flex-1 py-3 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {suggestionLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Generating...
                </>
              ) : (
                "🎯 Generate Suggestions"
              )}
            </button>

            <button
              type="submit"
              disabled={createLoading}
              className="flex-1 py-3 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {createLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Publishing...
                </>
              ) : status === "draft" ? (
                "💾 Save Draft"
              ) : (
                "🚀 Publish Blog"
              )}
            </button>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            * Required fields
          </p>
        </form>
      </div>
    </div>
  );
};

export default WriteBlog;