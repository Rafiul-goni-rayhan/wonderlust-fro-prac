import DestinationCard from '@/components/DestinationCard';
import React from 'react';

const DestinationPage = async() => {
    //api call kortechi backend theke sob destination data niye asbo jeta database e save ache.
    const res=await fetch('http://localhost:5000/destination')
    const destinations=await res.json()
    // console.log(destinations)
    return (
        <div>
            <h1>all Destinations</h1>
             <div className="grid grid-cols-4 gap-5">
                {
                    destinations.map(destination => <DestinationCard key={destination._id} destination={destination}/>)
                }

            </div>
        </div>
    );
};

export default DestinationPage;