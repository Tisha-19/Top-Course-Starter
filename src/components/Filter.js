const Filter=(props)=>{
    let filterData=props.filterData;
    let category=props.category;
    let setCategory=props.setCategory;
    function filterHandler(title){
        setCategory(title);
    }
    return(
        <div className="w-11/12 max-w-max flex flex-wrap mx-auto py-4  justify-center items-center space-x-4 gap-y-4 ">
            {filterData.map((data)=>{
                return (
                <button className={
                    ` duration-300 bg-black text-white rounded-md font-medium text-lg px-2 py-1 hover:bg-opacity-50
                border-2 ${category===data.title?"bg-opacity-60 border-white":"bg-opacity-40 border-transparent"}`
                } key={data.id}
                onClick={()=>filterHandler(data.title)}>
                    {data.title}

                </button>
                ); 
            })}
        </div>
    )
}
export default Filter;