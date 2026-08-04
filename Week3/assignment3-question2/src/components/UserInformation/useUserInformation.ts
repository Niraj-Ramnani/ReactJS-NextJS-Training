import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { UserInformation } from "./types";

const useUserInformation = () => {
  const firstNameInputRef = useRef<HTMLInputElement>(null);

  const [submittedUsers, setSubmittedUsers] = useState<
    UserInformation[]
  >([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserInformation>();

  useEffect(() => {
    firstNameInputRef.current?.focus();
  }, []);

  const onSubmit = (data: UserInformation) => {
    setSubmittedUsers((previousUsers) => [
      ...previousUsers,
      data,
    ]);

    reset();

    firstNameInputRef.current?.focus();
  };

  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
    submittedUsers,
    firstNameInputRef,
  };
};

export default useUserInformation;