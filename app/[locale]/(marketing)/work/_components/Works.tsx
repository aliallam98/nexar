"use client"
import MediaParallaxCard, { MediaType } from "../../MediaParallaxCard"

const items = [
    {
    title:"",
    eyebrow:"",
    imageUrl :"/work/1.png",
    ratio :"16 / 9",
    type:"image",
    align:"bottom-left"
},
{
    title:"",
    eyebrow:"",
    imageUrl :"/work/2.png",
    ratio :"16 / 9",
    type:"image",
    align:"bottom-left"
},
{
    title:"",
    eyebrow:"",
    imageUrl :"/work/3.png",
    ratio :"16 / 9",
    type:"image",
    align:"bottom-left"
}
]


export default function Works(){
    return(
        <div className="container">
                     <MediaParallaxCard
                        src="/work/3.png"
                        type="image"
                        ratio="21 / 9"
                        intensity={0.22}
                        scale={1.12}
                        radius={50}
                        eyebrow="Featured Film"
                        title="Crafted for those who notice the details"
                        align="bottom-left"
                      />
                      <div className="grid grid-cols-2 gap-10 mt-10">
                          <MediaParallaxCard
                        src="/work/1.png"
                        type="image"
                        intensity={0.22}
                        scale={1}
                        radius={50}
                        eyebrow="Featured Film"
                        title="Crafted for those who notice the details"
                        align="bottom-left"
                      />
                             <MediaParallaxCard
                        src="/work/2.png"
                        type="image"
                        intensity={0.22}
                        scale={1}
                        radius={50}
                        eyebrow="Featured Film"
                        title="Crafted for those who notice the details"
                        align="bottom-left"
                      />
                      </div>
        </div>
    )
}