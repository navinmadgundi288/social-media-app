import { useContext, useState } from "react";
import { PostContext } from "../context/PostContext";


const AddPost = () => {
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [prevImage, setPrevImage] = useState(null);

  const { createPost } = useContext(PostContext);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPrevImage(reader.result);
      }
      reader.readAsDataURL(file);
    } else {
      setPrevImage(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('hii')
    createPost(text, image);

  };
  return (
    <div className="p-6 max-w-lg mt-12 mx-auto border border-gray-600 text-white bg-linear-to-l from-[#13072e] to-[#3f2182] rounded shadow-md">
      <h2 className="text-lg font-semibold mb-4">New Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium">Caption</label>
          <textarea
            onChange={(e) => setText(e.target.value)}
            className="w-full mt-1 text-black focus:outline-none p-2 border rounded bg-white"
            rows="4"
            value={text}
            required />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium">Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full mt-1 p-2 border border-gray-300 rounded"
          />
        </div>

        {prevImage && (
          <div className="mb-4">
            <img
              src={prevImage}
              alt="Preview"
              className="w-full h-48 object-cover rounded"
            />
          </div>
        )}

        <div className="flex justify-end">
          <button type="submit" className="bg-blue-500 text-white p-2 rounded">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddPost;
