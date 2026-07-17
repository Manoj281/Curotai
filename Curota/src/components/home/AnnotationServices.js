import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from './ServiceCard';
import { useNavigate } from 'react-router-dom';

const AnnotationServices = () => {


  const services = [
    {
      title: "Segmentation",
      image: "/img/box1.png",
      title2:"Precision for Object Separation",
      description: "Pixel-level separation of objects from background. Essential for autonomous vehicles, medical imaging, and satellite analysis where precise boundaries determine model accuracy."
    },
    {
      title: "Keypoint",
      image: "/img/box2.png",
      title2:"Precision Mapping for Details",
      description: "Landmark-based annotation for skeletal structures, facial features, and joint positions. Used in pose estimation, gesture recognition, and motion analysis."
    },
    {
      title: "Polygon",
      image: "/img/box3.png",
      title2:"Custom Shapes For Irregularity",
      description: "Custom multi-point shapes for irregular or non-rectangular objects. Ideal for annotating complex real-world items like vehicles at angles, machinery, or organic forms."
    },
    {
      title: "Bounding Box",
      image: "/img/box4.png",
      title2:"Versatility in Object Detection",
      description: "Fast, consistent rectangular annotation for object detection tasks. The most scalable format for large datasets — optimized for speed without sacrificing accuracy."
    },
    {
      title: "Video Annotation",
      image: "/img/box-video.svg",
      title2:"Tracking Across Frames",
      description: "Frame-by-frame annotation for moving objects, tracking, and event detection. Supports temporal labeling across sequences for use cases like surveillance, autonomous driving, and industrial inspection."
    }
  ];

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
        ease: "easeOut"
      }
    }
  };

  // Modify the ServiceCard to include scroll functionality
  const ModifiedServiceCard = (props) => {
    const navigate = useNavigate();

    const handleReadMore = () => {
      // Navigate to services page
      navigate('/services');

      // Use setTimeout to ensure navigation completes before scrolling
      setTimeout(() => {
        let sectionId = '';
        switch(props.title) {
          case 'Segmentation':
            sectionId = 'segmentation';
            break;
          case 'Keypoint':
            sectionId = 'keypoint';
            break;
          case 'Polygon':
            sectionId = 'polygon';
            break;
          case 'Bounding Box':
            sectionId = 'bounding-box';
            break;
          case 'Video Annotation':
            sectionId = 'video-annotation';
            break;
          default:
            return;
        }

        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    };

    return <ServiceCard {...props} onReadMore={handleReadMore} />;
  };

  return (
    <div className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-[46px] bg-[url('../public/img/background-image-0.png')] bg-cover bg-center overflow-hidden min-h-[76vh]">
      <div className="md:max-w-screen-xl w-auto lg:px-[25px] xl:px-0 mx-auto text-center mb-6 sm:mb-[30px]">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ 
            duration: 0.5, 
            ease: "easeOut"
          }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#203e40]"
        >
          Our Expertise
        </motion.h1>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-y-[50px]  mt-8 sm:mt-10 md:mt-[60px] justify-items-center"
        >
          {services.map((service, index) => (
            <ModifiedServiceCard key={index} {...service} index={index} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default AnnotationServices;