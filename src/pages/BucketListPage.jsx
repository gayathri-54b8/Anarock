import {useState} from 'react'

import Navbar from '../components/Layout/Navbar'
import BucketListTabs from '../components/BucketList/BucketListTabs'
import WishList from '../components/BucketList/WishList'
import VisitedList from '../components/BucketList/VisitedList'

const BucketListPage = () => {
  const [activeTab, setActiveTab] =
    useState('wishlist')

  return (
    <>
      <Navbar />

      <div className="bucket-page">
        <h1>My Bucket List</h1>

        <BucketListTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {activeTab === 'wishlist' ? (
          <WishList />
        ) : (
          <VisitedList />
        )}
      </div>
    </>
  )
}

export default BucketListPage