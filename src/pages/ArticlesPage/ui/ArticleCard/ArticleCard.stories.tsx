import type { Meta, StoryObj } from "@storybook/react-webpack5";
import type { Article } from "@/entities/Article";
import type { User } from "@/entities/User";
import { ArticleCard } from "./ArticleCard";

const author: User = {
  id: "2",
  username: "social-blog",
  name: "Команда social-blog",
  avatar: "https://i.pravatar.cc/120?img=13",
};

const article: Article = {
  id: "1",
  title: "Как устроен Feature-Sliced Design",
  subtitle: "Разбираем слои, слайсы и правила импортов на практике",
  image: "https://picsum.photos/seed/fsd/800/450",
  createdAt: "2025-02-10",
  views: 1284,
  authorId: author.id,
  tags: ["IT", "Разработка"],
  content: [
    "Feature-Sliced Design помогает держать фронтенд под контролем, когда проект перестаёт помещаться в голове одного разработчика.",
  ],
};

const articleWithoutImage: Article = {
  id: "2",
  title: "Чек-лист код-ревью для фронтенд-команды",
  subtitle: "Что проверять в первую очередь и какие замечания оставлять на потом",
  createdAt: "2025-05-27",
  views: 640,
  authorId: "7",
  tags: ["IT", "Управление"],
  content: [
    "Хорошее код-ревью снижает риски и передаёт знания внутри команды, а не ищет виноватого.",
  ],
};

const meta = {
  title: "pages/ArticlesPage/ArticleCard",
  component: ArticleCard,
  args: {
    article,
    author,
  },
} satisfies Meta<typeof ArticleCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutImage: Story = {
  args: {
    article: articleWithoutImage,
    author: {
      id: "7",
      username: "elena",
      name: "Елена Морозова",
      avatar: "https://i.pravatar.cc/120?img=47",
    },
  },
};

export const WithoutAuthor: Story = {
  args: {
    author: undefined,
  },
};
