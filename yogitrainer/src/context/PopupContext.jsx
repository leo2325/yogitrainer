"use client";

import { createContext, useContext, useState } from "react";

const PopupContext = createContext();

export const usePopup = () => useContext(PopupContext);

export const PopupProvider = ({ children }) => {
  const [popupData, setPopupData] = useState(null);

  const openPopup = ({ type, content }) => {
    setPopupData({ type, content });
  };

  const closePopup = () => setPopupData(null);

  return (
    <PopupContext.Provider value={{ popupData, openPopup, closePopup }}>
      {children}
    </PopupContext.Provider>
  );
};
