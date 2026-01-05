import http from "k6/http";
import { sleep } from "k6";

export let options = {
  vus: 25,          // number of virtual users
  duration: "30s",  // how long to run the test
};

export default function () {
  http.get("http://cafestatic");
  sleep(1);
}
