import axios from "axios";
import { useNavigate } from "react-router";

export const FilterBar = () => {

  const navigate = useNavigate();
  const categories = [
  { key: "all", value: "All" },
  { key: "javascript", value: "JavaScript" },
  { key: "react js", value: "React JS" },
  { key: "live", value: "Live" },
  { key: "music", value: "Music" },
  { key: "data structures", value: "Data Structures" },
  { key: "web development", value: "Web Development" },
  { key: "gadgets", value: "Gadgets" },
  { key: "comedy", value: "Comedy" },
  { key: "news", value: "News" },
  { key: "sports", value: "Sports" },
  { key: "travel", value: "Travel" }
]


const handleClick = (key) =>{
  if(key === "all") return;
  navigate(`/search-by-category/${key}`);
}
  
  return (
    <div className="bg-black w-full sticky top-[56px] z-30">
      <div className={`
        flex !w-full gap-3 items-center py-3 
        overflow-x-auto no-scrollbar 
        transition-all duration-300
      `}>
        {categories.map((cat, idx) => (
          <button 
            key={idx} 
            className="whitespace-nowrap px-3 py-1.5 bg-[#272727] text-white rounded-lg text-sm font-medium hover:bg-[#3f3f3f] transition cursor-pointer flex-shrink-0"
            onClick={()=> handleClick(cat?.key)}
          >
            {cat?.value}
          </button>
        ))}
      </div>
    </div>
  );
};
