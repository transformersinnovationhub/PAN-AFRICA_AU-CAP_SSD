
window.AppState = {
  role: localStorage.getItem('role') || 'enumerator',
  households: JSON.parse(localStorage.getItem('households')) || [
  {
    "id": "HH-001",
    "lga": "East",
    "baseline": {
      "well": 48,
      "res": 38,
      "ag": 33
    },
    "followup": {
      "well": 50,
      "res": 37,
      "ag": 38
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-002",
    "lga": "North",
    "baseline": {
      "well": 31,
      "res": 44,
      "ag": 33
    },
    "followup": {
      "well": 30,
      "res": 41,
      "ag": 32
    },
    "delta": -2,
    "priority": "High",
    "status": "validated"
  },
  {
    "id": "HH-003",
    "lga": "South",
    "baseline": {
      "well": 38,
      "res": 40,
      "ag": 53
    },
    "followup": {
      "well": 35,
      "res": 46,
      "ag": 56
    },
    "delta": 2,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-004",
    "lga": "South",
    "baseline": {
      "well": 48,
      "res": 52,
      "ag": 40
    },
    "followup": {
      "well": 54,
      "res": 53,
      "ag": 41
    },
    "delta": 3,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-005",
    "lga": "North",
    "baseline": {
      "well": 30,
      "res": 43,
      "ag": 33
    },
    "followup": {
      "well": 32,
      "res": 40,
      "ag": 38
    },
    "delta": 1,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-006",
    "lga": "Central",
    "baseline": {
      "well": 38,
      "res": 54,
      "ag": 50
    },
    "followup": {
      "well": 37,
      "res": 59,
      "ag": 47
    },
    "delta": 0,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-007",
    "lga": "West",
    "baseline": {
      "well": 51,
      "res": 37,
      "ag": 46
    },
    "followup": {
      "well": 53,
      "res": 38,
      "ag": 50
    },
    "delta": 2,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-008",
    "lga": "Central",
    "baseline": {
      "well": 41,
      "res": 49,
      "ag": 32
    },
    "followup": {
      "well": 45,
      "res": 52,
      "ag": 30
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-009",
    "lga": "Central",
    "baseline": {
      "well": 41,
      "res": 36,
      "ag": 39
    },
    "followup": {
      "well": 42,
      "res": 41,
      "ag": 42
    },
    "delta": 3,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-010",
    "lga": "East",
    "baseline": {
      "well": 30,
      "res": 53,
      "ag": 33
    },
    "followup": {
      "well": 30,
      "res": 57,
      "ag": 30
    },
    "delta": 0,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-011",
    "lga": "East",
    "baseline": {
      "well": 53,
      "res": 37,
      "ag": 41
    },
    "followup": {
      "well": 57,
      "res": 36,
      "ag": 45
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-012",
    "lga": "North",
    "baseline": {
      "well": 39,
      "res": 36,
      "ag": 38
    },
    "followup": {
      "well": 40,
      "res": 35,
      "ag": 41
    },
    "delta": 1,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-013",
    "lga": "Central",
    "baseline": {
      "well": 44,
      "res": 51,
      "ag": 55
    },
    "followup": {
      "well": 47,
      "res": 52,
      "ag": 52
    },
    "delta": 0,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-014",
    "lga": "South",
    "baseline": {
      "well": 31,
      "res": 54,
      "ag": 35
    },
    "followup": {
      "well": 30,
      "res": 60,
      "ag": 32
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-015",
    "lga": "North",
    "baseline": {
      "well": 51,
      "res": 55,
      "ag": 53
    },
    "followup": {
      "well": 54,
      "res": 57,
      "ag": 57
    },
    "delta": 3,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-016",
    "lga": "West",
    "baseline": {
      "well": 41,
      "res": 31,
      "ag": 36
    },
    "followup": {
      "well": 38,
      "res": 35,
      "ag": 40
    },
    "delta": 2,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-017",
    "lga": "North",
    "baseline": {
      "well": 49,
      "res": 50,
      "ag": 53
    },
    "followup": {
      "well": 52,
      "res": 50,
      "ag": 52
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-018",
    "lga": "East",
    "baseline": {
      "well": 48,
      "res": 36,
      "ag": 38
    },
    "followup": {
      "well": 45,
      "res": 38,
      "ag": 39
    },
    "delta": 0,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-019",
    "lga": "East",
    "baseline": {
      "well": 31,
      "res": 47,
      "ag": 51
    },
    "followup": {
      "well": 32,
      "res": 50,
      "ag": 52
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-020",
    "lga": "South",
    "baseline": {
      "well": 50,
      "res": 46,
      "ag": 47
    },
    "followup": {
      "well": 52,
      "res": 52,
      "ag": 53
    },
    "delta": 5,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-021",
    "lga": "West",
    "baseline": {
      "well": 32,
      "res": 54,
      "ag": 35
    },
    "followup": {
      "well": 32,
      "res": 60,
      "ag": 34
    },
    "delta": 2,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-022",
    "lga": "South",
    "baseline": {
      "well": 49,
      "res": 42,
      "ag": 45
    },
    "followup": {
      "well": 50,
      "res": 40,
      "ag": 50
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-023",
    "lga": "South",
    "baseline": {
      "well": 47,
      "res": 42,
      "ag": 35
    },
    "followup": {
      "well": 53,
      "res": 39,
      "ag": 41
    },
    "delta": 3,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-024",
    "lga": "East",
    "baseline": {
      "well": 36,
      "res": 32,
      "ag": 40
    },
    "followup": {
      "well": 37,
      "res": 31,
      "ag": 45
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-025",
    "lga": "Central",
    "baseline": {
      "well": 54,
      "res": 48,
      "ag": 46
    },
    "followup": {
      "well": 58,
      "res": 46,
      "ag": 48
    },
    "delta": 1,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-026",
    "lga": "Central",
    "baseline": {
      "well": 45,
      "res": 42,
      "ag": 53
    },
    "followup": {
      "well": 47,
      "res": 42,
      "ag": 50
    },
    "delta": 0,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-027",
    "lga": "Central",
    "baseline": {
      "well": 41,
      "res": 33,
      "ag": 51
    },
    "followup": {
      "well": 42,
      "res": 31,
      "ag": 48
    },
    "delta": -1,
    "priority": "High",
    "status": "approved"
  },
  {
    "id": "HH-028",
    "lga": "West",
    "baseline": {
      "well": 34,
      "res": 35,
      "ag": 33
    },
    "followup": {
      "well": 40,
      "res": 38,
      "ag": 33
    },
    "delta": 3,
    "priority": "Low",
    "status": "validated"
  },
  {
    "id": "HH-029",
    "lga": "South",
    "baseline": {
      "well": 51,
      "res": 34,
      "ag": 42
    },
    "followup": {
      "well": 52,
      "res": 36,
      "ag": 48
    },
    "delta": 3,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-030",
    "lga": "East",
    "baseline": {
      "well": 51,
      "res": 38,
      "ag": 33
    },
    "followup": {
      "well": 53,
      "res": 40,
      "ag": 39
    },
    "delta": 3,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-031",
    "lga": "East",
    "baseline": {
      "well": 55,
      "res": 42,
      "ag": 46
    },
    "followup": {
      "well": 58,
      "res": 44,
      "ag": 43
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-032",
    "lga": "West",
    "baseline": {
      "well": 51,
      "res": 49,
      "ag": 47
    },
    "followup": {
      "well": 56,
      "res": 53,
      "ag": 47
    },
    "delta": 3,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-033",
    "lga": "East",
    "baseline": {
      "well": 55,
      "res": 50,
      "ag": 45
    },
    "followup": {
      "well": 61,
      "res": 51,
      "ag": 43
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-034",
    "lga": "East",
    "baseline": {
      "well": 30,
      "res": 34,
      "ag": 52
    },
    "followup": {
      "well": 30,
      "res": 32,
      "ag": 56
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-035",
    "lga": "North",
    "baseline": {
      "well": 52,
      "res": 34,
      "ag": 40
    },
    "followup": {
      "well": 53,
      "res": 39,
      "ag": 43
    },
    "delta": 3,
    "priority": "Low",
    "status": "validated"
  },
  {
    "id": "HH-036",
    "lga": "Central",
    "baseline": {
      "well": 50,
      "res": 35,
      "ag": 35
    },
    "followup": {
      "well": 50,
      "res": 36,
      "ag": 36
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-037",
    "lga": "North",
    "baseline": {
      "well": 42,
      "res": 55,
      "ag": 34
    },
    "followup": {
      "well": 46,
      "res": 57,
      "ag": 34
    },
    "delta": 2,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-038",
    "lga": "North",
    "baseline": {
      "well": 31,
      "res": 36,
      "ag": 34
    },
    "followup": {
      "well": 34,
      "res": 38,
      "ag": 31
    },
    "delta": 1,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-039",
    "lga": "North",
    "baseline": {
      "well": 32,
      "res": 52,
      "ag": 45
    },
    "followup": {
      "well": 34,
      "res": 51,
      "ag": 47
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-040",
    "lga": "North",
    "baseline": {
      "well": 38,
      "res": 33,
      "ag": 31
    },
    "followup": {
      "well": 41,
      "res": 30,
      "ag": 33
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-041",
    "lga": "East",
    "baseline": {
      "well": 47,
      "res": 52,
      "ag": 52
    },
    "followup": {
      "well": 46,
      "res": 52,
      "ag": 55
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-042",
    "lga": "South",
    "baseline": {
      "well": 44,
      "res": 49,
      "ag": 32
    },
    "followup": {
      "well": 45,
      "res": 48,
      "ag": 36
    },
    "delta": 1,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-043",
    "lga": "South",
    "baseline": {
      "well": 37,
      "res": 44,
      "ag": 41
    },
    "followup": {
      "well": 37,
      "res": 41,
      "ag": 41
    },
    "delta": -1,
    "priority": "High",
    "status": "draft"
  },
  {
    "id": "HH-044",
    "lga": "South",
    "baseline": {
      "well": 30,
      "res": 45,
      "ag": 49
    },
    "followup": {
      "well": 35,
      "res": 45,
      "ag": 49
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-045",
    "lga": "East",
    "baseline": {
      "well": 46,
      "res": 54,
      "ag": 49
    },
    "followup": {
      "well": 43,
      "res": 52,
      "ag": 49
    },
    "delta": -2,
    "priority": "High",
    "status": "validated"
  },
  {
    "id": "HH-046",
    "lga": "North",
    "baseline": {
      "well": 38,
      "res": 30,
      "ag": 31
    },
    "followup": {
      "well": 43,
      "res": 33,
      "ag": 33
    },
    "delta": 3,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-047",
    "lga": "South",
    "baseline": {
      "well": 45,
      "res": 49,
      "ag": 44
    },
    "followup": {
      "well": 49,
      "res": 49,
      "ag": 50
    },
    "delta": 3,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-048",
    "lga": "North",
    "baseline": {
      "well": 55,
      "res": 51,
      "ag": 33
    },
    "followup": {
      "well": 53,
      "res": 49,
      "ag": 38
    },
    "delta": 0,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-049",
    "lga": "North",
    "baseline": {
      "well": 36,
      "res": 54,
      "ag": 45
    },
    "followup": {
      "well": 38,
      "res": 51,
      "ag": 48
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-050",
    "lga": "North",
    "baseline": {
      "well": 43,
      "res": 41,
      "ag": 43
    },
    "followup": {
      "well": 41,
      "res": 43,
      "ag": 45
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-051",
    "lga": "West",
    "baseline": {
      "well": 37,
      "res": 49,
      "ag": 38
    },
    "followup": {
      "well": 39,
      "res": 47,
      "ag": 40
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-052",
    "lga": "Central",
    "baseline": {
      "well": 49,
      "res": 30,
      "ag": 34
    },
    "followup": {
      "well": 52,
      "res": 35,
      "ag": 32
    },
    "delta": 2,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-053",
    "lga": "North",
    "baseline": {
      "well": 52,
      "res": 43,
      "ag": 53
    },
    "followup": {
      "well": 50,
      "res": 41,
      "ag": 53
    },
    "delta": -1,
    "priority": "High",
    "status": "draft"
  },
  {
    "id": "HH-054",
    "lga": "South",
    "baseline": {
      "well": 36,
      "res": 35,
      "ag": 48
    },
    "followup": {
      "well": 37,
      "res": 37,
      "ag": 50
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-055",
    "lga": "North",
    "baseline": {
      "well": 36,
      "res": 52,
      "ag": 32
    },
    "followup": {
      "well": 37,
      "res": 58,
      "ag": 38
    },
    "delta": 4,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-056",
    "lga": "South",
    "baseline": {
      "well": 47,
      "res": 35,
      "ag": 32
    },
    "followup": {
      "well": 46,
      "res": 38,
      "ag": 35
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-057",
    "lga": "South",
    "baseline": {
      "well": 42,
      "res": 41,
      "ag": 48
    },
    "followup": {
      "well": 47,
      "res": 45,
      "ag": 51
    },
    "delta": 4,
    "priority": "Low",
    "status": "validated"
  },
  {
    "id": "HH-058",
    "lga": "South",
    "baseline": {
      "well": 44,
      "res": 35,
      "ag": 51
    },
    "followup": {
      "well": 48,
      "res": 36,
      "ag": 52
    },
    "delta": 2,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-059",
    "lga": "Central",
    "baseline": {
      "well": 41,
      "res": 41,
      "ag": 32
    },
    "followup": {
      "well": 42,
      "res": 41,
      "ag": 37
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-060",
    "lga": "Central",
    "baseline": {
      "well": 53,
      "res": 50,
      "ag": 45
    },
    "followup": {
      "well": 55,
      "res": 53,
      "ag": 44
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-061",
    "lga": "Central",
    "baseline": {
      "well": 54,
      "res": 49,
      "ag": 54
    },
    "followup": {
      "well": 52,
      "res": 55,
      "ag": 53
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-062",
    "lga": "East",
    "baseline": {
      "well": 50,
      "res": 36,
      "ag": 41
    },
    "followup": {
      "well": 53,
      "res": 33,
      "ag": 46
    },
    "delta": 2,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-063",
    "lga": "South",
    "baseline": {
      "well": 50,
      "res": 53,
      "ag": 38
    },
    "followup": {
      "well": 53,
      "res": 52,
      "ag": 44
    },
    "delta": 3,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-064",
    "lga": "East",
    "baseline": {
      "well": 37,
      "res": 38,
      "ag": 36
    },
    "followup": {
      "well": 35,
      "res": 38,
      "ag": 38
    },
    "delta": 0,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-065",
    "lga": "Central",
    "baseline": {
      "well": 43,
      "res": 36,
      "ag": 55
    },
    "followup": {
      "well": 42,
      "res": 35,
      "ag": 60
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-066",
    "lga": "North",
    "baseline": {
      "well": 54,
      "res": 54,
      "ag": 47
    },
    "followup": {
      "well": 54,
      "res": 53,
      "ag": 51
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-067",
    "lga": "West",
    "baseline": {
      "well": 41,
      "res": 51,
      "ag": 53
    },
    "followup": {
      "well": 46,
      "res": 53,
      "ag": 53
    },
    "delta": 2,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-068",
    "lga": "North",
    "baseline": {
      "well": 53,
      "res": 32,
      "ag": 40
    },
    "followup": {
      "well": 55,
      "res": 35,
      "ag": 40
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-069",
    "lga": "South",
    "baseline": {
      "well": 46,
      "res": 30,
      "ag": 48
    },
    "followup": {
      "well": 51,
      "res": 31,
      "ag": 48
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-070",
    "lga": "Central",
    "baseline": {
      "well": 49,
      "res": 46,
      "ag": 35
    },
    "followup": {
      "well": 50,
      "res": 44,
      "ag": 32
    },
    "delta": -1,
    "priority": "High",
    "status": "approved"
  },
  {
    "id": "HH-071",
    "lga": "North",
    "baseline": {
      "well": 55,
      "res": 40,
      "ag": 39
    },
    "followup": {
      "well": 59,
      "res": 44,
      "ag": 38
    },
    "delta": 2,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-072",
    "lga": "East",
    "baseline": {
      "well": 44,
      "res": 39,
      "ag": 49
    },
    "followup": {
      "well": 41,
      "res": 45,
      "ag": 52
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-073",
    "lga": "East",
    "baseline": {
      "well": 41,
      "res": 54,
      "ag": 40
    },
    "followup": {
      "well": 44,
      "res": 55,
      "ag": 41
    },
    "delta": 2,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-074",
    "lga": "Central",
    "baseline": {
      "well": 38,
      "res": 44,
      "ag": 51
    },
    "followup": {
      "well": 37,
      "res": 50,
      "ag": 54
    },
    "delta": 3,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-075",
    "lga": "Central",
    "baseline": {
      "well": 32,
      "res": 45,
      "ag": 49
    },
    "followup": {
      "well": 38,
      "res": 49,
      "ag": 55
    },
    "delta": 5,
    "priority": "Low",
    "status": "validated"
  },
  {
    "id": "HH-076",
    "lga": "West",
    "baseline": {
      "well": 54,
      "res": 46,
      "ag": 53
    },
    "followup": {
      "well": 51,
      "res": 50,
      "ag": 53
    },
    "delta": 0,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-077",
    "lga": "South",
    "baseline": {
      "well": 40,
      "res": 34,
      "ag": 46
    },
    "followup": {
      "well": 43,
      "res": 33,
      "ag": 50
    },
    "delta": 2,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-078",
    "lga": "Central",
    "baseline": {
      "well": 38,
      "res": 31,
      "ag": 47
    },
    "followup": {
      "well": 39,
      "res": 31,
      "ag": 46
    },
    "delta": 0,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-079",
    "lga": "East",
    "baseline": {
      "well": 39,
      "res": 53,
      "ag": 32
    },
    "followup": {
      "well": 40,
      "res": 57,
      "ag": 38
    },
    "delta": 4,
    "priority": "Low",
    "status": "validated"
  },
  {
    "id": "HH-080",
    "lga": "Central",
    "baseline": {
      "well": 50,
      "res": 32,
      "ag": 47
    },
    "followup": {
      "well": 55,
      "res": 33,
      "ag": 48
    },
    "delta": 2,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-081",
    "lga": "South",
    "baseline": {
      "well": 44,
      "res": 32,
      "ag": 48
    },
    "followup": {
      "well": 46,
      "res": 35,
      "ag": 51
    },
    "delta": 3,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-082",
    "lga": "North",
    "baseline": {
      "well": 52,
      "res": 33,
      "ag": 33
    },
    "followup": {
      "well": 50,
      "res": 36,
      "ag": 36
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-083",
    "lga": "North",
    "baseline": {
      "well": 53,
      "res": 48,
      "ag": 31
    },
    "followup": {
      "well": 51,
      "res": 49,
      "ag": 29
    },
    "delta": -1,
    "priority": "High",
    "status": "validated"
  },
  {
    "id": "HH-084",
    "lga": "Central",
    "baseline": {
      "well": 37,
      "res": 36,
      "ag": 32
    },
    "followup": {
      "well": 41,
      "res": 39,
      "ag": 38
    },
    "delta": 4,
    "priority": "Low",
    "status": "draft"
  },
  {
    "id": "HH-085",
    "lga": "South",
    "baseline": {
      "well": 42,
      "res": 31,
      "ag": 51
    },
    "followup": {
      "well": 47,
      "res": 32,
      "ag": 57
    },
    "delta": 4,
    "priority": "Low",
    "status": "validated"
  },
  {
    "id": "HH-086",
    "lga": "South",
    "baseline": {
      "well": 43,
      "res": 46,
      "ag": 34
    },
    "followup": {
      "well": 48,
      "res": 50,
      "ag": 35
    },
    "delta": 3,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-087",
    "lga": "North",
    "baseline": {
      "well": 43,
      "res": 33,
      "ag": 37
    },
    "followup": {
      "well": 40,
      "res": 39,
      "ag": 34
    },
    "delta": 0,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-088",
    "lga": "North",
    "baseline": {
      "well": 40,
      "res": 32,
      "ag": 44
    },
    "followup": {
      "well": 40,
      "res": 33,
      "ag": 44
    },
    "delta": 0,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-089",
    "lga": "North",
    "baseline": {
      "well": 38,
      "res": 35,
      "ag": 30
    },
    "followup": {
      "well": 37,
      "res": 35,
      "ag": 34
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-090",
    "lga": "Central",
    "baseline": {
      "well": 55,
      "res": 46,
      "ag": 37
    },
    "followup": {
      "well": 60,
      "res": 50,
      "ag": 39
    },
    "delta": 4,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-091",
    "lga": "Central",
    "baseline": {
      "well": 37,
      "res": 43,
      "ag": 33
    },
    "followup": {
      "well": 40,
      "res": 45,
      "ag": 37
    },
    "delta": 3,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-092",
    "lga": "Central",
    "baseline": {
      "well": 43,
      "res": 52,
      "ag": 54
    },
    "followup": {
      "well": 48,
      "res": 54,
      "ag": 58
    },
    "delta": 4,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-093",
    "lga": "Central",
    "baseline": {
      "well": 48,
      "res": 48,
      "ag": 43
    },
    "followup": {
      "well": 49,
      "res": 46,
      "ag": 45
    },
    "delta": 0,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-094",
    "lga": "West",
    "baseline": {
      "well": 41,
      "res": 51,
      "ag": 55
    },
    "followup": {
      "well": 38,
      "res": 49,
      "ag": 59
    },
    "delta": 0,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-095",
    "lga": "West",
    "baseline": {
      "well": 34,
      "res": 32,
      "ag": 37
    },
    "followup": {
      "well": 32,
      "res": 34,
      "ag": 40
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-096",
    "lga": "Central",
    "baseline": {
      "well": 54,
      "res": 47,
      "ag": 34
    },
    "followup": {
      "well": 51,
      "res": 48,
      "ag": 38
    },
    "delta": 1,
    "priority": "Medium",
    "status": "approved"
  },
  {
    "id": "HH-097",
    "lga": "East",
    "baseline": {
      "well": 39,
      "res": 48,
      "ag": 32
    },
    "followup": {
      "well": 38,
      "res": 48,
      "ag": 38
    },
    "delta": 2,
    "priority": "Medium",
    "status": "validated"
  },
  {
    "id": "HH-098",
    "lga": "West",
    "baseline": {
      "well": 51,
      "res": 41,
      "ag": 44
    },
    "followup": {
      "well": 50,
      "res": 45,
      "ag": 45
    },
    "delta": 1,
    "priority": "Medium",
    "status": "draft"
  },
  {
    "id": "HH-099",
    "lga": "Central",
    "baseline": {
      "well": 47,
      "res": 34,
      "ag": 54
    },
    "followup": {
      "well": 51,
      "res": 38,
      "ag": 57
    },
    "delta": 4,
    "priority": "Low",
    "status": "approved"
  },
  {
    "id": "HH-100",
    "lga": "East",
    "baseline": {
      "well": 51,
      "res": 38,
      "ag": 39
    },
    "followup": {
      "well": 52,
      "res": 37,
      "ag": 37
    },
    "delta": -1,
    "priority": "High",
    "status": "draft"
  }
],
  audit: JSON.parse(localStorage.getItem('audit')) || [],

  save() {
    localStorage.setItem('households', JSON.stringify(this.households));
    localStorage.setItem('audit', JSON.stringify(this.audit));
    document.dispatchEvent(new Event('state:updated'));
  },

  setRole(role) {
    this.role = role;
    localStorage.setItem('role', role);
    document.dispatchEvent(new Event('role:changed'));
  },

  updateHousehold(id, patch) {
    const h = this.households.find(x => x.id === id);
    if (!h) return;
    Object.assign(h, patch);
    this.recalc(h);
    this.log('HOUSEHOLD_UPDATED', { id });
  },

  recalc(h) {
    h.delta = Math.round(((h.followup.well - h.baseline.well) +
      (h.followup.res - h.baseline.res) +
      (h.followup.ag - h.baseline.ag)) / 3);
    h.priority = h.delta < 0 ? 'High' : h.delta < 3 ? 'Medium' : 'Low';
    this.save();
  },

  log(action, meta={}) {
    this.audit.push({
      action, meta, role: this.role, time: new Date().toISOString()
    });
    this.save();
  }
};


AppState.log('FOLLOWUP_UPDATED', { id });
AppState.log('CASE_VALIDATED', { id });
AppState.log('CASE_APPROVED', { id });



function toggleMenu() {
  const menuButton = document.getElementById("menu-button");
  const sideMenu = document.getElementById("sidebar");
  sideMenu.classList.toggle("active");
  menuButton.classList.toggle("active");
}