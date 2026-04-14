import { motion } from "framer-motion";
import Buttons from "./Buttons";
import Loan from "../assets/Loan.svg";

export default function Heros() {
  return (
    <section className="pt-6 px-6 md:px-20 min-h-screen bg-linear-to-b from-white to-green-50">
      <div className=" grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
            Fast & Easy Loans <br />
            <span className="text-green-700">For Your Needs</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-lg">
            Get quick access to personal, business (SME), and student loans with
            flexible repayment and zero hidden charges.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Buttons text="Apply Now" variant="primary" />
            <Buttons text="Learn More" variant="secondary" />
          </div>

          {/* TRUST BADGES */}
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-500">
            <span>✔ No hidden fees</span>
            <span>✔ Fast approval</span>
            <span>✔ Secure process</span>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <div>
          {/* Main Card */}
          <img src={Loan} alt="" />
          {/* <div className="w-full h-100 md:h-125 bg-white rounded-[30px] shadow-xl border border-gray-100 flex flex-col justify-center items-center">
            <p className="text-gray-500 text-sm">Available Balance</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              ₦1,200,000
            </h2>

            <div className="mt-6 w-[80%] h-2 bg-gray-200 rounded-full">
              <div className="w-[70%] h-full bg-green-600 rounded-full"></div>
            </div>

            <p className="text-sm text-gray-500 mt-2">Loan Progress</p>
          </div>
          FLOATING CARD
          <div className="absolute -bottom-6 -left-6 bg-green-700 text-white p-4 rounded-2xl shadow-2xl">
            <p className="text-sm">Loan Approved</p>
            <h3 className="text-xl font-bold">₦500,000</h3>
          </div>
          SECOND FLOATING CARD
          <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-2xl border">
            <p className="text-sm text-gray-500">Interest Rate</p>
            <h3 className="text-lg font-bold text-green-700">5.2%</h3>
          </div> */}
        </div>
      </div>
    </section>
  );
}
