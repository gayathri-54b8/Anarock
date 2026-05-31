const BucketListTabs = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="tabs-container">
      <button
        className={
          activeTab === 'wishlist'
            ? 'active-tab'
            : ''
        }
        onClick={() =>
          setActiveTab('wishlist')
        }
      >
        Wishlist
      </button>

      <button
        className={
          activeTab === 'visited'
            ? 'active-tab'
            : ''
        }
        onClick={() =>
          setActiveTab('visited')
        }
      >
        Visited
      </button>
    </div>
  )
}

export default BucketListTabs