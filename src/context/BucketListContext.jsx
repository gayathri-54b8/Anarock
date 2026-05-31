import { createContext, useState, useEffect } from "react";

export const BucketListContext = createContext();

export const BucketListProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  });

  const [visited, setVisited] = useState(() => {
    return JSON.parse(localStorage.getItem("visited")) || [];
  });

  useEffect(() => {
    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(
      "visited",
      JSON.stringify(visited)
    );
  }, [visited]);

  const addToWishlist = country => {
    const exists = wishlist.find(
      item => item.cca3 === country.cca3
    );

    if (!exists) {
      setWishlist([...wishlist, country]);
    }
  };

  const addToVisited = country => {
    const exists = visited.find(
      item => item.cca3 === country.cca3
    );

    if (!exists) {
      setVisited([...visited, country]);
    }
  };

  const removeWishlist = code => {
    setWishlist(
      wishlist.filter(item => item.cca3 !== code)
    );
  };

  const removeVisited = code => {
    setVisited(
      visited.filter(item => item.cca3 !== code)
    );
  };

  return (
    <BucketListContext.Provider
      value={{
        wishlist,
        visited,
        addToWishlist,
        addToVisited,
        removeWishlist,
        removeVisited,
      }}
    >
      {children}
    </BucketListContext.Provider>
  );
};