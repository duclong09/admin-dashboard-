"use client";

import React, { useState, useEffect } from "react";
import categories from "../public/data/datacategories";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
const COLOR_PALETE = ["#471396", "#FF4F0F", "#0ABAB5", "#F564A9", "#A4DD00"];

const CategoryDistributionChart = () => {
  const [categoriesData, setCategoryData] = useState([]);
  useEffect(() => {
    setCategoryData(categories.categoriesData);
    console.log("categories item: ", categories.categoriesData);
  }, []);

  return (
    <motion.div
      className="bg-[#1e2746] backdrop-blur-md shadow-lg rounded-xl p-4 md:p-6 border border-[#1e2746] mx-2 md:mx-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <h2 className="text-base md:text-lg font-medium mb-4 text-gray-50 text-center md:text-left">
        Category Distribution
      </h2>
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoriesData}
              cx="50%"
              cy="50%"
              labelLine={false}
              dataKey="value"
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
            >
              {categoriesData.map((v, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLOR_PALETE[index % COLOR_PALETE.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default CategoryDistributionChart;
