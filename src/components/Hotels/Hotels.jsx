import { useSearchParams } from "react-router-dom";
import useFetch from "../../hooks/UseFetch";
import Loader from "../Loader";


function Hotels(){
    const [searchParams , setSearchParams] = useSearchParams();
    const destination = searchParams.get("destination");
    const room = JSON.parse(searchParams.get("destination"))?.room ;
    //روم رو به صورت اپشنال مینویسیم شاید وجو نداشته باشه
    const {isLoading , data}=useFetch(
        "http:/localhost:5000/hotels" ,
         `host_location_like=${destination || ""}
          name_like = ${destination || ""}
          &accommodates_gte=${room || 1}`)

          //در اینجا کوِری استرینگ ما روی لوکیشن و نیم و اکومودیت سرچ انجام میده
          //زمانی که اینو به جیسون سرور میدیم اطلاعاتی که به ما میده یک سری طالاعات فیلتر شدس بر حسب چیزهایی که خودمون خواستیم

          if(isLoading) <Loader/>

          return <div>{data.length}</div>

    
}

export default Hotels;