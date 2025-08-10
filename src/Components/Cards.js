
import {RES_URL} from "../utilits/links"
const Cards = (props) => {
    // console.log(props);
    const {resdata}=props
    
    return (
      <div className="m-4 p-4 w-[260px] rounded-lg" style={{ backgroundColor: "#e3efe769" }}>
        <img className="rounded-lg"
          src={RES_URL+resdata.info.cloudinaryImageId}
          alt=""
          srcSet=""
        />
        <h3 className="font-bold py-2 text-lg">{resdata.info.name}</h3>
        {/* <h3>{props.resdata.info.name}</h3> */}
        <h3 className="break-words">{resdata.info.cuisines.join(",")}</h3>
        <h3>{resdata.info.avgRating}</h3>
        <h3>{resdata.info.costForTwo}</h3>
      </div>
    );
  };

  export default Cards;