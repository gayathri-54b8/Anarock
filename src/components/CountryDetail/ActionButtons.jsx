import {useContext} from 'react'
import {BucketListContext} from '../../context/BucketListContext'

const ActionButtons = ({country}) => {
  const {
    wishlist,
    visited,
    addToWishlist,
    addToVisited,
  } = useContext(BucketListContext)

  const isWishlisted = wishlist.some(
    item => item.cca3 === country.cca3
  )

  const isVisited = visited.some(
    item => item.cca3 === country.cca3
  )

  return (
    <div className="action-buttons">
      <button
        disabled={isWishlisted}
        onClick={() =>
          addToWishlist(country)
        }
      >
        {isWishlisted
          ? 'Added To Bucket List'
          : 'Add To Bucket List'}
      </button>

      <button
        disabled={isVisited}
        onClick={() =>
          addToVisited(country)
        }
      >
        {isVisited
          ? 'Already Visited'
          : 'Mark As Visited'}
      </button>
    </div>
  )
}

export default ActionButtons