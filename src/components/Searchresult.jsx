import { useState } from "react";
import Moviecard from './Moviecard';
function Searchresult(props) {

  return (
    <form>
      <Moviecard />
      <button type="submit">Add selected</button>
    </form>
  );
}
export default Searchresult;