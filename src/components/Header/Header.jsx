import {MdLocationOn} from "react-icons/md";
import {HiCalendar, HiMinus, HiPlus, HiSearch} from "react-icons/hi";
import { useRef, useState } from "react";
import useOutsideClick from "../../hooks/UseOutsideClick";
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRange, DateRangePicker } from 'react-date-range';
import { format } from "date-fns";
import { createSearchParams, useNavigate, useSearchParams } from "react-router-dom";

function Header(){

    const [destination , setDestination] = useState("");
    const [openOption , setOpenOption] = useState(false);
    const [options , setOptions] = useState({adult:1,children:0,room:1})
    const [date , setDate] = useState([
        {
            startDate: new Date(),
            endDate: new Date(),
            key: 'tranveling-date-range',
        }
    ]);
    const [openDate , setOpenDate] = useState(false);

    const navigate = useNavigate();

    const [searchParams , setSearchParams] = useSearchParams();

    const handleOptions = (name , operation) =>{
        setOptions(prev=>{
            return{
                ...prev,
                [name]: operation == "inc" ? options[name] + 1 : options[name] - 1,

                //دلیل اینکه نیم رو داخل براکت مینویسیم اینه که داینامیک باشه و این متغیر بر اساس نیم داره تغییر میکنه
                //مقدار پریویس یک ریترنه که ابجکته و استیت جدیدمون هم یک ابجکته
                //یعنی کل مقادیری که داره رو یک کلون ازشون میگیره
                
            }
        })
    }

    const handleSearch = ()=>{

        const encodedParams = createSearchParams({

            date:JSON.stringify(date),
            destination,
            options:JSON.stringify(options)


        });

        navigate({
            pathname:"/hotels",
            search:encodedParams.toString(),
        })

    }
    

    return(
        <>
        
        
        
        <div className="header">
            <div className="headerSearch">
                <div className="headerSearchItem">
                    <MdLocationOn className="headerIcon" />
                    <input onChange={(e)=>setDestination(e.target.value)} type="text" placeholder="where to go?" className="headerSearchInput" name="destination" id="destination" value={destination}  />
                    <span className="seperator"></span>
                </div>

                <div className="headerSearchItem">
                    <HiCalendar className="headerIcon dateIcon" />

                    <div onClick={()=>setOpenDate(!openDate)}  className="dateDropDown">
                        {`${format(date[0].startDate,"MM/dd/yyyy")} to ${format(date[0].endDate,"MM/dd/yyyy")}`}
                    </div>
                    {openDate && <DateRange 
                    onChange={item => setDate([item.selection])} 
                    ranges={date} 
                    className="date"
                    minDate={new Date()}
                    moveRangeOnFirstSelection={true} />}

                    <span className="seperator"></span>
                </div>

                <div className="headerSearchItem">
                    <div 
                    id="optionDropDown"
                    onClick={()=>setOpenOption(!openOption)}
                    >{options.adult} adult &bull; {options.children} children &bull; {options.room} room</div>
                    
                    <span className="seperator"></span>
                </div>
                 
                <div className="headerSearchItem">
                    <button className="headerSearchBtn" onClick={handleSearch}>
                        <HiSearch className="headerIcon" />
                    </button>
                </div>
                
            </div>
                {openOption && <GuestOptionList setOpenOption={setOpenOption } handleOptions={handleOptions} options={options} />}

        </div>
    </>
    )
}

export default Header ;

function GuestOptionList({options , handleOptions ,setOpenOption}){
    const optionsRef = useRef();
    useOutsideClick(optionsRef ,()=>setOpenOption(false));
    return(
        <div className="guestOPtion" ref={optionsRef}>
            <OptionItem handleOptions={handleOptions} type="adult" options={options} minLimit={1}/>
            <OptionItem handleOptions={handleOptions} type="children" options={options} minLimit={0}/>
            <OptionItem handleOptions={handleOptions} type="room" options={options} minLimit={1}/>

        </div>
    )
};


function OptionItem({options , type , minLimit , handleOptions}){
    return(
        <div className="guestOptionItem">
            <span className="optionText">{type}</span>
            <div className="optionCounter">
                <button onClick={()=> handleOptions(type, "dec")} className="optionCounterBtn" disabled={options[type]<=  minLimit}>
                {/* زمانی این بات رو دیسیبل کن که اون شرط برقرار باشه */}
                
                    <HiMinus className="icon"/>
                </button>

                <span className="optionCounterNumber">{options[type]}</span>

                <button onClick={()=> handleOptions(type , "inc")} className="optionCounterBtn">
                    <HiPlus className="icon"/>
                </button>
            </div>
        </div>
    )
}