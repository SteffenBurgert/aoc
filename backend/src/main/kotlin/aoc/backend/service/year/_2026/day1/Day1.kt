package aoc.backend.service.year._2026.day1

import aoc.backend.service.catalog.DayInfo
import aoc.backend.service.file.FileValidation
import aoc.backend.service.year.Day
import org.springframework.stereotype.Component

@Component("day1_2026")
@DayInfo(2026, 1)
class Day1() : Day {
    override fun validate(lines: List<String>): Boolean {
        return FileValidation.validate(lines, Regex("\\d+"))
    }

    override fun part1(lines: List<String>): Long {
        var result = 1L
        sortedList(lines).takeLast(3).forEach { result *= it.first }

        return result
    }

    override fun part2(lines: List<String>): Long {
        var result = 1L
        sortedList(lines).take(3).forEach { result *= it.first }

        return result
    }

    private fun sortedList(lines: List<String>): List<Pair<Int, Int>> {
        val map = mutableMapOf<Int, Int>()

        lines.forEach { line ->
            val num = line.toInt()
            map[num] = map.getOrDefault(num, 0) + 1
        }

        return map.toList().sortedBy { it.second }
    }
}
