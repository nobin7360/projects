import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from "react-router";

const Book = ({singlebook}) => {
    // const book=use(bookResponse)
    const {bookName,bookId,publisher,yearOfPublishing,tags,rating,image,category}=singlebook;

    return (
        <Link to={`/bookDetail/${bookId}`}>
        <div className="card bg-base-100 w-96 shadow-sm border p-6">
  <figure className="p-4 bg-gray-300 w-2/3 mx-auto">
    <img
      className=""
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <div className="flex justify-between items-center gap-5">
        {
            tags.map((tag,index)=><button key={index}>{tag}</button>)
        }
    </div>
    <h2 className="card-title">
      {bookName}
      <div className="badge badge-secondary">{yearOfPublishing}</div>
    </h2>
    <p>Book By: {publisher}</p>
    <div className="border-t-2 border-dashed"></div>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating}<FaStarHalfAlt /></div>
    </div>
  </div>
</div>
        </Link>
    );
};

export default Book;