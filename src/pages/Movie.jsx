//rfc
import { NavLink } from "react-router";
import ListMovie from "../components/ListMovie";

export default function Movie() {
  return (
    <div>
      <NavLink to="/add-movie">Tambah Data Baru</NavLink>
      <ListMovie />
    </div>
  );
}
