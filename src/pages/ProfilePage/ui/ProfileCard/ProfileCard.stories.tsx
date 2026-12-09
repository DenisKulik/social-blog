import type { Meta, StoryObj } from "@storybook/react-webpack5";
import type { Profile } from "@/entities/Profile";
import { ProfileCard } from "./ProfileCard";

const meta = {
  title: "pages/ProfilePage/ProfileCard",
  component: ProfileCard,
  args: {
    profile: {
      first: "Elon",
      lastname: "Musk",
      age: 55,
      currency: "RUB",
      country: "RU",
      username: "admin",
      avatar: "https://example.com/avatar.jpg",
    } satisfies Profile,
  },
} satisfies Meta<typeof ProfileCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutAvatar: Story = {
  args: {
    profile: {
      first: "Иван",
      lastname: "Иванов",
      age: 30,
      currency: "USD",
      country: "US",
      username: "ivan",
      avatar: "",
    },
  },
};
