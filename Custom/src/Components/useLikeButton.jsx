import React, { useState } from 'react'

const useLikeButton = () => {
    const[liked,setLiked]=useState(false);
    const[count,setCount]=useState(100);


    const toggleLike=()=>{
        if(liked)
        {
            setCount(count-1);
        }
        else{
            setCount(count+1);
        }

        setLiked(!liked);
    };

  return{liked,count,toggleLike};
};


export default useLikeButton