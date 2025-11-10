import { getEle } from "./../controller/index.js";

class Validation {
  checkEmpty(value, errorId, mess) {
    if (value === "") {
      getEle(errorId).style.display = "block";
      getEle(errorId).innerHTML = mess;
      return false;
    }

    getEle(errorId).style.display = "none";
    getEle(errorId).innerHTML = "";
    return true;
  }

  checkOption(idSelect, errorId, mess) {
    const optionSelect = getEle(idSelect).selectedIndex;

    if (optionSelect === 0) {
      getEle(errorId).style.display = "block";
      getEle(errorId).innerHTML = mess;
      return false;
    }

    getEle(errorId).style.display = "none";
    getEle(errorId).innerHTML = "";
    return true;
  }

  checkProductName(value, errorId, mess) {
    let letter = /^[a-zA-Z0-9\s\-\+\.\(\)]+$/;

    if (value.match(letter)) {
      getEle(errorId).style.display = "none";
      getEle(errorId).innerHTML = "";
      return true;
    }

    getEle(errorId).style.display = "block";
    getEle(errorId).innerHTML = mess;
    return false;
  }

  checkCharacterString(value, errorId, mess) {
    let letter = /^[a-zA-ZÀ-ỹ0-9\s,.\-():&]+$/;

    if (value.match(letter)) {
      getEle(errorId).style.display = "none";
      getEle(errorId).innerHTML = "";
      return true;
    }

    getEle(errorId).style.display = "block";
    getEle(errorId).innerHTML = mess;
    return false;
  }

  checkCharacterNumber(value, errorId, mess) {
    let number = /^[1-9][0-9]*$/;

    if (value.match(number)) {
      getEle(errorId).style.display = "none";
      getEle(errorId).innerHTML = "";
      return true;
    }

    getEle(errorId).style.display = "block";
    getEle(errorId).innerHTML = mess;
    return false;
  }

  checkImgUrl(value, errorId, mess) {
    let imgUrl = /^https?:\/\/[^\s]+?\.(jpg|jpeg|png|gif|webp)$/i;

    if (value.match(imgUrl)) {
      getEle(errorId).style.display = "none";
      getEle(errorId).innerHTML = "";
      return true;
    }

    getEle(errorId).style.display = "block";
    getEle(errorId).innerHTML = mess;
    return false;
  }

  checkMinMax(value, errorId, mess, min, max) {
    if (min <= Number(value) && Number(value) <= max) {
      getEle(errorId).style.display = "none";
      getEle(errorId).innerHTML = "";
      return true;
    }

    getEle(errorId).style.display = "block";
    getEle(errorId).innerHTML = mess;
    return false;
  }

  checkLenght(value, errorId, mess, min, max) {
    if (min <= value.trim().length && value.trim().length <= max) {
      getEle(errorId).style.display = "none";
      getEle(errorId).innerHTML = "";
      return true;
    }

    getEle(errorId).style.display = "block";
    getEle(errorId).innerHTML = mess;
    return false;
  }
}

export default Validation;
