// "use client";

// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";
// import image1 from "@/public/images/1.jpg";
// import image2 from "@/public/images/5.jpg";
// import image3 from "@/public/images/6.jpg";
// import image4 from "@/public/images/7.jpg";

// const cards = [image1, image2, image3, image4]; // repeat or use different images

// export default function CarouselComponent() {
//   return (
//     <Carousel className="w-full max-w-5xl mx-auto py-8">
//       <CarouselContent className="-ml-4">
//         {cards.map((img, i) => (
//           <CarouselItem
//             key={i}
//             // 👇 this is the important part: makes card smaller & multiple visible
//             className="pl-4 basis-3/4 sm:basis-1/2 lg:basis-1/3"
//           >
//             <div className="bg-gray-100 rounded-3xl  h-full flex items-center justify-center">
//               <div className="w-full rounded-2xl overflow-hidden bg-white">
//                 <img
//                   src={img.src}
//                   alt={`card-${i}`}
//                   className="w-full h-40 md:h-44 lg:h-48 object-cover"
//                 />
//               </div>
//             </div>
//           </CarouselItem>
//         ))}
//       </CarouselContent>

//       {/* round arrows */}
//       <CarouselPrevious className="h-10 w-10 rounded-full bg-white shadow-md border-none text-gray-700 hover:bg-gray-100" />
//       <CarouselNext className="h-10 w-10 rounded-full bg-white shadow-md border-none text-gray-700 hover:bg-gray-100" />
//     </Carousel>
//   );
// }

"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import image1 from "@/public/images/1.jpg";
import image2 from "@/public/images/5.jpg";
import image3 from "@/public/images/6.jpg";
import image4 from "@/public/images/7.jpg";

const cards = [image1, image2, image3, image4];
const AUTOPLAY_DELAY = 3000; // ms between slides

export default function CarouselComponent() {
  const [api, setApi] = React.useState<CarouselApi | null>(null);
  const isPaused = React.useRef(false);

  // Auto-play: advance one slide every AUTOPLAY_DELAY ms
  React.useEffect(() => {
    if (!api) return;

    const timer = setInterval(() => {
      if (!isPaused.current) {
        api.scrollNext();
      }
    }, AUTOPLAY_DELAY);

    return () => clearInterval(timer);
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      className="w-full max-w-6xl mx-auto py-4 sm:py-6 md:py-8 px-2 sm:px-4"
      opts={{
        align: "start",
        loop: true,
        dragFree: false,
      }}
      // Pause auto-play while the user hovers or drags
      onMouseEnter={() => { isPaused.current = true; }}
      onMouseLeave={() => { isPaused.current = false; }}
      onTouchStart={() => { isPaused.current = true; }}
      onTouchEnd={() => { isPaused.current = false; }}
    >
      <CarouselContent className="-ml-2 sm:-ml-4 cursor-grab active:cursor-grabbing select-none">
        {cards.map((img, i) => (
          <CarouselItem
            key={i}
            className="pl-2 sm:pl-4 basis-[85%] sm:basis-3/4 md:basis-1/2 lg:basis-1/3"
          >
            <div className="bg-gray-100 rounded-3xl h-full flex items-center justify-center">
              <div className="w-full rounded-2xl overflow-hidden bg-white shadow-sm">
                <img
                  src={img.src}
                  alt={`card-${i}`}
                  className="w-full h-40 sm:h-44 md:h-52 lg:h-60 object-cover"
                  draggable={false}
                />
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* hide arrows on mobile, show from sm+ */}
      <CarouselPrevious className="hidden sm:flex h-10 w-10 rounded-full bg-white shadow-md border-none text-gray-700 hover:bg-gray-100" />
      <CarouselNext className="hidden sm:flex h-10 w-10 rounded-full bg-white shadow-md border-none text-gray-700 hover:bg-gray-100" />
    </Carousel>
  );
}
