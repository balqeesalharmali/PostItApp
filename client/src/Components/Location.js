import { useEffect ,useState} from "react";
import axios from "axios";
const Location=()=>{
    const [ip,setIP]=useState(null);
    const [geoData,setgeoData]=useState(null);
    
    const fetchIPAddress = async()=>{
        try{
            const response = await axios.get("https://api.ipify.org?format=json");
            setIP(response.data.ip);
        }catch(error){
            console.error("Error fetching IP address : ",error.message);
        }
    };


    const getgeoLocationData = async () =>{
        if(!ip) return;
        try{
            const response = await axios.get(
                `https://geo.ipify.org/api/v2/country,city?apiKey=at_PguQL5TBL4phJRedjT9LNOgYnlH4H&ipAddress=${ip}`
                
            );
            console.log("GeoLocation Data:", response.data);
            setgeoData(response.data);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       queueMicrotaskq
        }catch(error){
            console.error("Error fetching geolocation data:", error.message);
        }
    };

    useEffect(() => {
        fetchIPAddress();
    }, []);

    useEffect(() => {
        if (ip) {
        getgeoLocationData();
        }
    }, [ip]);


    return(
        <div>
            <br/>
            <br/>
            {ip? <p>IP Address: {ip}</p>:<p>Loading IP address...</p>}
            {geoData?(
                <div>
                    Country: {geoData.location.country}
                    <br/>
                    City: {geoData.location.city} 
                    <br/>
                    Region: {geoData.location.region}
                    <br/>
                    Latitude: {geoData.location.lat}
                    <br/>
                    longitude: {geoData.location.lng}
                    
                </div>
            ):(
                <p>Loading Geolocation Data...</p>
            )}

        </div>
    );

}
export default Location;