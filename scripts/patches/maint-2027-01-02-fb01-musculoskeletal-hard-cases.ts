// MAINT-2027-01-02-FB01-MUSCULOSKELETAL · Musculoskeletal Disorders topic (hard-cases-canonical)
// Preconditions from dec70ef
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "sa_arthritis_matrix_01",
    path: ["topic"],
    before: "Cardiovascular Disorders",
    after: "Musculoskeletal Disorders",
    note: "Owner-approved topic: rheumatoid arthritis versus osteoarthritis",
  }),
]);
