import { useState } from "react";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [videos, setVideos] = useState([]);
  const API_KEY = "AIzaSyD1PBbPa6oEHPq9WYwgmYl8bB0ZEwE8lx0";
  const CHANNELS = [
    "UCf5sMJIq6rjaJPVELQ2-O6Q",
    "UC9To7-sbTiezEjA6BLW-O8Q",
    "UC3QueY1kzxRUUrHK39BT38g",
    "UCwxbF5txtAU-FtM0uE1LERw",
    "UCwxbF5txtAU-FtM0uE1LERw"
  ];
  const searchVideos = async () => {
    let results = [];
    for (let channelId of CHANNELS) {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=5&q=${searchQuery}&key=${API_KEY}`
      );
      const data = await res.json();
      if (data.items) results = results.concat(data.items);
    }
    setVideos(results);
  };
  return (
    <div className="min-h-screen bg-yellow-50 relative">
      <div className="flex justify-center items-center p-6 bg-gradient-to-r from-yellow-200 to-pink-200">
        <img src="ganesha.png" alt="Ganesha" className="h-20 mx-2" />
        <img src="lakshmi.png" alt="Lakshmi" className="h-20 mx-2" />
        <img src="saraswati.png" alt="Saraswati" className="h-20 mx-2" />
      </div>
      <div className="flex justify-center mt-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search videos..."
          className="p-2 w-1/2 border rounded-l-md focus:outline-none"
        />
        <button
          onClick={searchVideos}
          className="bg-yellow-400 p-2 rounded-r-md hover:bg-yellow-500"
        >
          Search
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
        {videos.map((video) => (
          <a
            key={video.id.videoId}
            href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
            target="_blank"
            rel="noreferrer"
            className="border rounded shadow hover:shadow-lg p-2"
          >
            <img
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
              className="rounded"
            />
            <h3 className="font-semibold mt-2">{video.snippet.title}</h3>
            <p className="text-sm text-gray-600">
              {video.snippet.description.length > 100
                ? video.snippet.description.substring(0, 100) + "..."
                : video.snippet.description}
            </p>
          </a>
        ))}
      </div>
      <div className="fixed right-4 top-20">
        <div className="relative group">
          <button className="p-2 bg-gray-800 text-white rounded-full">⋮</button>
          <div className="absolute right-0 mt-2 hidden group-hover:block bg-white shadow rounded">
            <a href="book.pdf" target="_blank" className="block px-4 py-2 hover:bg-gray-100">Book PDF</a>
            <a href="#other" className="block px-4 py-2 hover:bg-gray-100">Other Resources</a>
            <a href="#contact" className="block px-4 py-2 hover:bg-gray-100">Contact</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
