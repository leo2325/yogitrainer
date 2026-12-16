
"use client";

import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom";
import { usePopup } from "../../context/PopupContext";
import PopUp from "./modal/PopUp";

const RetreatPopupContent = lazy(() =>
  import("./popupContent/RetreatPopupContent")
);

const SpacePopupContent = lazy(() =>
  import("./popupContent/SpacePopupContent")
);

const StagePopupContent = lazy(() =>
  import("./popupContent/StagePopupContent")
);

const ResaPopupContent = lazy(() =>
  import("./popupContent/ResaPopupContent")
);

const NewClassPopupContent = lazy(() =>
  import("./popupContent/NewClassPopupContent")
);

export default function GlobalPopUp() {
  const { popupData, closePopup } = usePopup();

  if (!popupData) return null;

  const { type, content } = popupData;

  let popupContent = null;

  switch (type) {
    case "retreat":
      popupContent = <RetreatPopupContent retreat={content} />;
      break;

    case "space":
      popupContent = <SpacePopupContent space={content} />;
      break;

    case "stage":
    case "stageGlobal":
    case "stagePauline":
      popupContent = <StagePopupContent stage={content} />;
      break;

    case "resa":
      popupContent = <ResaPopupContent schedule={content} />;
      break;

    case "newClass":
      popupContent = <NewClassPopupContent course={content} />;
      break;

    default:
      return null;
  }

  return ReactDOM.createPortal(
    <PopUp isOpen={true} onClose={closePopup}>
      <Suspense fallback={null}>
        {popupContent}
      </Suspense>
    </PopUp>,
    document.body
  );
}
