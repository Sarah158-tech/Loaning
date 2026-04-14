// import React from 'react'

import CallAction from "./Component/CallAction";
import Eligibility from "./Component/Eligibility";
import FAQ from "./Component/Faqs";
import Footers from "./Component/Footers";
import Heros from "./Component/Heros";
import LoanOption from "./Component/LoanOption";
import Navbar from "./Component/Navbar";
import Process from "./Component/Process";

import Testimony from "./Component/Testimony";
import WhyUs from "./Component/WhyUs";

function Loan() {
  return (
    <div>
      <Navbar />
      <Heros />
      <LoanOption />
      <Process />
      <WhyUs />
      <Eligibility />
      <Testimony />
      <CallAction />
      <FAQ />
      <Footers />
    </div>
  );
}

export default Loan;
