import { useCallback, useEffect, useState, type FC } from "react";
import {
  Avatar,
  Button,
  Card,
  Col,
  Descriptions,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Space,
  Typography,
} from "antd";
import { CloseOutlined, EditOutlined, SaveOutlined, UserOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import * as cls from "./ProfileCard.module.scss";
import { useAppDispatch, useAppSelector } from "@/app/providers/StoreProvider";
import {
  getProfileError,
  getProfileIsSaving,
  profileActions,
  profileFormSchema,
  updateProfileData,
  type Profile,
  type ProfileFormValues,
} from "@/entities/Profile";
import { POPULAR_CURRENCIES } from "@/entities/Currency";
import { COUNTRIES } from "@/entities/Country";

interface Props {
  profile: Profile;
  className?: string;
}

export const ProfileCard: FC<Props> = ({ profile, className }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isSaving = useAppSelector(getProfileIsSaving);
  const error = useAppSelector(getProfileError);
  const [isEditing, setIsEditing] = useState(false);
  const [form] = Form.useForm<ProfileFormValues>();
  const avatarUrl = Form.useWatch("avatar", form);

  useEffect(() => {
    if (isEditing) {
      form.setFieldsValue(profile);
    }
  }, [form, isEditing, profile]);

  const createZodRule = useCallback(
    (field: keyof ProfileFormValues) => ({
      validator: (_: unknown, value: unknown): Promise<void> => {
        const result = profileFormSchema.shape[field].safeParse(value);

        if (!result.success) {
          return Promise.reject(
            new Error(t(result.error.issues[0]?.message ?? "Некорректное значение")),
          );
        }

        return Promise.resolve();
      },
    }),
    [t],
  );

  const startEditing = useCallback(() => {
    dispatch(profileActions.clearError());
    setIsEditing(true);
  }, [dispatch]);

  const cancelEditing = useCallback(() => {
    form.resetFields();
    dispatch(profileActions.clearError());
    setIsEditing(false);
  }, [dispatch, form]);

  const submit = async (values: ProfileFormValues) => {
    const result = profileFormSchema.safeParse(values);

    if (!result.success) {
      form.setFields(
        result.error.issues.map((issue) => ({
          name: issue.path[0] as keyof ProfileFormValues,
          errors: [t(issue.message)],
        })),
      );

      return;
    }

    try {
      await dispatch(updateProfileData(result.data)).unwrap();
      setIsEditing(false);
    } catch {
      // Ошибка сохранения выводится из стора через getProfileError.
    }
  };

  const onFinish = (values: ProfileFormValues) => {
    void submit(values);
  };

  const country = COUNTRIES.find((item) => item.code === profile.country);
  const currency = POPULAR_CURRENCIES.find((item) => item.code === profile.currency);

  return (
    <Card
      className={clsx(cls.ProfileCard, className)}
      variant="borderless"
      styles={{ body: { padding: "clamp(20px, 4vw, 32px)" } }}
    >
      <div className={cls.header}>
        <Avatar
          className={cls.avatar}
          size={96}
          src={avatarUrl || profile.avatar}
          icon={<UserOutlined />}
        />
        <div className={cls.identity}>
          <Typography.Title level={3} style={{ margin: 0 }}>
            {profile.first} {profile.lastname}
          </Typography.Title>
          <Typography.Text className={cls.username} type="secondary">
            @{profile.username}
          </Typography.Text>
        </div>
        {isEditing ? (
          <Button className={cls.editButton} icon={<CloseOutlined />} onClick={cancelEditing}>
            {t("Отмена")}
          </Button>
        ) : (
          <Button
            className={cls.editButton}
            type="primary"
            icon={<EditOutlined />}
            onClick={startEditing}
          >
            {t("Редактировать")}
          </Button>
        )}
      </div>

      {isEditing ? (
        <Form form={form} layout="vertical" requiredMark={false} onFinish={onFinish}>
          {error && <div className={cls.error}>{error}</div>}

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item label={t("Имя")} name="first" rules={[createZodRule("first")]}>
                <Input placeholder={t("Введите имя")} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item label={t("Фамилия")} name="lastname" rules={[createZodRule("lastname")]}>
                <Input placeholder={t("Введите фамилию")} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label={t("Имя пользователя")}
                name="username"
                rules={[createZodRule("username")]}
              >
                <Input placeholder={t("Введите имя пользователя")} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item label={t("Возраст")} name="age" rules={[createZodRule("age")]}>
                <InputNumber className={cls.fullWidth} min={1} max={120} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item label={t("Страна")} name="country" rules={[createZodRule("country")]}>
                <Select
                  options={COUNTRIES.map((item) => ({ value: item.code, label: t(item.name) }))}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item label={t("Валюта")} name="currency" rules={[createZodRule("currency")]}>
                <Select
                  options={POPULAR_CURRENCIES.map((item) => ({
                    value: item.code,
                    label: `${t(item.name)} (${item.symbol})`,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item
                label={t("Ссылка на аватар")}
                name="avatar"
                rules={[createZodRule("avatar")]}
              >
                <Input placeholder="https://example.com/avatar.jpg" />
              </Form.Item>
            </Col>
          </Row>

          <Space>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={isSaving}>
              {t("Сохранить")}
            </Button>
            <Button onClick={cancelEditing}>{t("Отмена")}</Button>
          </Space>
        </Form>
      ) : (
        <Descriptions column={{ xs: 1, sm: 2 }} colon={false}>
          <Descriptions.Item label={t("Возраст")}>{profile.age}</Descriptions.Item>
          <Descriptions.Item label={t("Страна")}>
            {t(country?.name ?? profile.country)}
          </Descriptions.Item>
          <Descriptions.Item label={t("Валюта")}>
            {currency ? `${t(currency.name)} (${currency.symbol})` : profile.currency}
          </Descriptions.Item>
        </Descriptions>
      )}
    </Card>
  );
};
