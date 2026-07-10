import { useState, useEffect } from "react"
import Cards from "../../Components/Cards";
import { FaFilter } from "react-icons/fa"

const Menu = () => {
    const [menu, setMenu] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [sortOption, setSortOption] = useState("A-Z");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(8);

    // loading data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("https://foodapp-server-fs7m.onrender.com/menu");
                const data = await response.json();
                // console.log(data);  
                setMenu(data);
                setFilteredItems(data)
            }
            catch (err) {
                console.log("error fetching data", err)
            }
        };
        fetchData();
    }, [])
    // filtering data based on the category
    const filterItems = (category) => {
        const filterd = category === "all" ? menu : menu.filter((item) => item.category === category);
        setFilteredItems(filterd)
        setSelectedCategory(category);
    }
    // show data function
    const showAll = () => {
        setFilteredItems(menu);
        setSelectedCategory("all");
        setCurrentPage(1);
    }
    const handleSortChange = (option) => {
        setSortOption(option);
        let sortedItems = [...filteredItems];
        switch (option) {
            case "A-Z":
                sortedItems.sort((a, b) => a.name.localeCompare(b.name))
                break;
            case "Z-A":
                sortedItems.sort((a, b) => b.name.localeCompare(a.name))
                break;
            case "Low-to-high":
                sortedItems.sort((a, b) => a.price - b.price)
                break;
            case "High-to-Low":
                sortedItems.sort((a, b) => b.price - a.price)
                break;
            default:
                break;
        }
        setFilteredItems(sortedItems)
        setCurrentPage(1)
    }
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber)
    }
    return (
        <div>
            {/* menu banner */}
            <div className="section-container pt-18 bg-linear-to-r from-indigo-500 from-0% to-100%">
                <div className="py-24 flex flex-col md:flex-row justify-between items-center gap-8 text-center">
                    <div className=" space-y-8 px-4">
                        <h2 className="md:text-5xl text-4xl font-bold leading-snug">For the Love of Delicious <span className="text-blue">Food</span></h2>
                        <p className="text-xl text-">Come with family & feel the joy of mouthwatering food such as Greek Salad, Lasagne, Butternut Pumpkin, Tokusen Wagyu, Olivas Rellenas and more for a moderate cost
                        </p>
                    </div>
                </div>
            </div>
            {/* menu shop section */}
            <div className="section-container mt-4">
                {/* Filtering and sorting */}
                <div className="flex flex-col md:flex-row flex-wrap md:justify-between items-center space-y-3 mb-8">
                    {/* buttons for all categories */}
                    <div className="flex justify-start md:items-center md:gap-8 gap-4 flex-wrap ">
                        <button onClick={showAll}
                            className={selectedCategory === "all" ? "active" : ""}
                        > All</button>
                        <button onClick={() => filterItems("salad")}
                            className={selectedCategory === "salad" ? "active" : ""}
                        >Salad</button>
                        <button onClick={() => filterItems("pizza")}
                            className={selectedCategory === "pizza" ? "active" : ""}
                        >Pizza</button>
                        <button onClick={() => filterItems("soups")}
                            className={selectedCategory === "soups" ? "active" : ""}
                        >Soups</button>
                        <button onClick={() => filterItems("deserts")}
                            className={selectedCategory === "deserts" ? "active" : ""}
                        >Deserts</button>
                        <button onClick={() => filterItems("drinks")}
                            className={selectedCategory === "drinks" ? "active" : ""}
                        >Drinks</button>
                    </div>

                    {/* sorting option */}
                    <div className="flex justify-end mb-4 ">
                        <div className=" bg-black p-2">
                            <FaFilter className="h-4 w-4 text-white" />
                        </div>
                        <select
                            name="sort" id="sort"
                            onChange={(e) => handleSortChange(e.target.value)}
                            className="bg-black text-white px-2 py-1 rounded-sm"
                            value={sortOption}>

                            <option value="default">Select</option>
                            <option value="A-Z">A - Z</option>
                            <option value="Z-A">Z - A</option>
                            <option value="Low-to-high">Low to high</option>
                            <option value="High-to-Low">High to Low</option>
                        </select>
                    </div>
                </div>

                {/* products card */}
                <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
                    {currentItems.map((item) => (
                        <div className="mx-2">

                            <Cards key={item._id} item={item} />
                        </div>
                    ))
                    }
                </div>
            </div>

            {/* pagination */}
            <div className="flex justify-center my-2">
                {
                    Array.from({ length: Math.ceil(filteredItems.length / itemsPerPage) }).map((_, index) => (
                        <button
                            key={index + 1} onClick={() => paginate(index + 1)}
                            className={`mx-2 px-2 py-1 rounded-full ${currentPage === index + 1 ? "bg-blue" : "bg-gray-600"}`}
                        >{index + 1}</button>
                    ))
                }
            </div>
        </div >
    )
}
export default Menu
