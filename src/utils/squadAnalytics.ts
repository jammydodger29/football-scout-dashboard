type SquadPlayer = {
  id: number;
  name: string;
  position: string | null;
  nationality: string;
  dateOfBirth: string;
};

const calculateAge = (dateOfBirth: string) => {
  const today = new Date();

  const birthDate = new Date(dateOfBirth);

  let age =
    today.getFullYear() - birthDate.getFullYear();

  const monthDifference =
    today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export const getAverageAge = (
  squad: SquadPlayer[]
) => {
  if (!squad.length) return 0;

  const totalAge = squad.reduce((sum, player) => {
    return sum + calculateAge(player.dateOfBirth);
  }, 0);

  return Math.round(totalAge / squad.length);
};

export const getPositionBreakdown = (
  squad: SquadPlayer[]
) => {
  const breakdown = {
    Goalkeeper: 0,
    Defender: 0,
    Midfielder: 0,
    Attacker: 0,
  };

const classifyPosition = (
  position: string | null
) => {
  if (!position) return null;

  const pos = position
    .toLowerCase()
    .replace("-", " ")
    .trim();

  // Goalkeeper
  if (pos.includes("goalkeeper") || pos === "gk") {
    return "Goalkeeper";
  }

  // Defender
  if (
    pos.includes("defence") ||
    pos.includes("defense") ||
    pos.includes("back") ||
    pos.includes("centre back") ||
    pos.includes("center back") ||
    pos.includes("cb") ||
    pos.includes("left back") ||
    pos.includes("right back") ||
    pos.includes("lb") ||
    pos.includes("rb")
  ) {
    return "Defender";
  }

  // Midfielder (includes wide + defensive + attacking mids)
  if (
    pos.includes("midfield") ||
    pos.includes("midfielder") ||
    pos.includes("cm") ||
    pos.includes("cdm") ||
    pos.includes("cam") ||
    pos.includes("left midfield") ||
    pos.includes("right midfield") ||
    pos.includes("wing") // IMPORTANT: wingers are midfield in most systems
  ) {
    return "Midfielder";
  }

  // Attacker (VERY IMPORTANT: broad coverage)
  if (
    pos.includes("attack") ||
    pos.includes("forward") ||
    pos.includes("striker") ||
    pos.includes("offence") ||
    pos.includes("offense") ||
    pos.includes("centre forward") ||
    pos.includes("center forward") ||
    pos.includes("cf") ||
    pos.includes("st")
  ) {
    return "Attacker";
  }

  return null;
};

  squad.forEach((player) => {
    const category = classifyPosition(
      player.position
    );

    if (category) {
      breakdown[category]++;
    }
  });

  return [
    {
      name: "Goalkeepers",
      value: breakdown.Goalkeeper,
    },
    {
      name: "Defenders",
      value: breakdown.Defender,
    },
    {
      name: "Midfielders",
      value: breakdown.Midfielder,
    },
    {
      name: "Attackers",
      value: breakdown.Attacker,
    },
  ];
};

export const getNationalityBreakdown = (
  squad: SquadPlayer[]
) => {
  const nationalityMap: Record<string, number> = {};

  squad.forEach((player) => {
    nationalityMap[player.nationality] =
      (nationalityMap[player.nationality] || 0) + 1;
  });

  return Object.entries(nationalityMap)
    .map(([name, value]) => ({
      name,
      value,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);
};