import { DeleteAlert } from "@/components/DeleteAlert";
import { EditModal } from "@/components/EditModal";
import { Button } from "@heroui/react";
import Image from "next/image";
import React from "react";
import { BiEdit } from "react-icons/bi";

const DestinationDetailesPage = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(`http://localhost:5000/destination/${id}`);
  const destination = await res.json();
  console.log(destination);
  const { imageUrl, destinationName, country, price, duration } = destination;
  return (
    <div className="max-w-6xl mx-auto mt-10 bg-white rounded-3xl shadow-lg p-5">
      
      <div>
        {/* <Button variant="outline" className="mb-5">
            <BiEdit/> Edit Destination
        </Button> */}
        <EditModal destination={destination}/>
        <DeleteAlert destination={destination}/>
      </div>
      <Image
        className=""
        alt={destinationName}
        src={imageUrl}
        height={400}
        width={400}
      />
      <h1>{destinationName}</h1>
      <p>{country}</p>
      <p>${price}</p>
      <p>{duration}</p>
    </div>
  );
};

export default DestinationDetailesPage;
