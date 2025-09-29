import DataTable from "./(dashboard)/table/page";
import Buttons from "./components/Buttons";

export default function Home() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-10">
          <Buttons />
          <DataTable />
        </div>
      </div>
    </div>
  );
}
