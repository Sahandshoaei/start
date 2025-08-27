import useFetch from "../hooks/UseFetch";

function LocationList(){

    const {data , isLoading} = useFetch("http://localhost:5000/hotels","");

    console.log(data.map((item)=>item.picture_url.url),"data:");
    

    if(isLoading){
        return <p>is loading...</p>
    }

    return(
        <div className="nearbyLocation">
            <h2>nearby Locations</h2>
            <div className="locationList">
                 {data.map((item)=>{
                    console.log(item.picture_url.url)
                return(
                    <div className="locationItem" key={item.id}>

                        <img src={item.thumbnail_url} alt={item.name} />
                        <div className="locationItemDesc">
                            <p className="location">{item.smart_location}</p>
                            <p className="name">{item.name}</p>
                            <p className="price">
                                €&nbsp;{item.price}&nbsp;
                                <span>night</span>
                            </p>
                        </div>

                    </div>
                )
            })}
            </div>

        </div>
    )
}

export default LocationList;