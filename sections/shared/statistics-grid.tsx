"use client";

import { motion } from "framer-motion";

import { firmStatistics } from "@/data/statistics";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export function StatisticsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {firmStatistics.map((stat, index) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05, duration: 0.45 }}
        >
          <Card className="h-full">
            <CardTitle className="text-3xl text-(--brand-navy)">{stat.value}</CardTitle>
            <p className="mt-1 text-sm font-medium text-(--text-strong)">{stat.label}</p>
            <CardDescription className="mt-2">{stat.detail}</CardDescription>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
