'use client';

import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { useEffect, useRef, useState } from 'react';
import Select from 'react-select';
import { FutureVolunteer, FormItem } from '@/shared/types/futureVolunteer';
import { patternValue } from '@/shared/constant/forbidenWords';
import { selectStyles } from '@/shared/styles/selectStyles'; //Стили для селекта из react-select (по другому стили для селекта не применяются, чтобы не засорять страницу вынес все стили в отдельный файл)
import ReCAPTCHA from 'react-google-recaptcha';
import styles from './styles.module.scss';
import { getRequest, postRequest } from '@/api/apiGetRequest';
import {
	teamEmploymentRoute,
	teamVolunteerSendEmailRoute
} from '@/shared/constant/endpoints';
import { IEmployment } from '@/api/api-types/ITeam';
import Loader from '../Loader/Loader';

const formItems: FormItem[] = [
	{
		label: {
			style: styles.form__labelSurname,
			text: 'Фамилия',
			span: '*'
		},
		input: {
			register: 'last_name',
			patternValue: patternValue,
			required: 'Обязательное поле',
			message: 'Пожалуйста, введите корректное значение',
			style: styles.form__input,
			type: 'text',
			placeholder: 'Иванов'
		}
	},
	{
		label: {
			style: styles.form__labelName,
			text: 'Имя',
			span: '*'
		},
		input: {
			register: 'first_name',
			patternValue: patternValue,
			required: 'Обязательное поле',
			message: 'Пожалуйста, введите корректное значение',
			style: styles.form__input,
			type: 'text',
			placeholder: 'Иван'
		}
	},
	{
		label: {
			style: styles.form__labelPatronymic,
			text: 'Отчество',
			span: '*'
		},
		input: {
			register: 'patronymic',
			patternValue: patternValue,
			required: 'Обязательное поле',
			message: 'Пожалуйста, введите корректное значение',
			style: styles.form__input,
			type: 'text',
			placeholder: 'Иванович'
		}
	},
	{
		label: {
			style: styles.form__labelPhone,
			text: 'Телефон',
			span: '*'
		},
		input: {
			register: 'phone',
			patternValue: /^(\+7|8)\d{10}$/,
			required: 'Обязательное поле',
			message: 'Пожалуйста, введите номер телефона',
			style: styles.form__inputPhone,
			type: 'tel',
			placeholder: '+7 (___)-___-__-__'
		}
	},
	{
		label: {
			style: styles.form__labelEmail,
			text: 'E-mail',
			span: '*'
		},
		input: {
			register: 'email',
			patternValue: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
			required: 'Обязательное поле',
			message: 'Пожалуйста, введите корректный электронный адрес',
			style: styles.form__inputEmail,
			type: 'email',
			placeholder: 'E-mail'
		}
	}
];

const Form = () => {
	const [employment, setEmployment] = useState<IEmployment[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
	const {
		register,
		handleSubmit,
		formState: { errors },
		control,
		reset
	} = useForm<FutureVolunteer>({
		mode: 'onChange',
		defaultValues: {
			employment_id: undefined
		}
	});

	useEffect(() => {
		getRequest(teamEmploymentRoute.path)
			.then((res) => {
				setEmployment(res);
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => setLoading(false));
	}, []);

	const optionsForm = employment.map((item) => {
		return { value: item.id, label: item.name };
	});

	const recaptchaRef = useRef<ReCAPTCHA | null>(null);

	const onSubmit: SubmitHandler<FutureVolunteer> = async (data) => {
    try {
      // console.log(data);
      postRequest(teamVolunteerSendEmailRoute.path, data);
      setShowSuccess(true);
      reset();
      recaptchaRef.current ? recaptchaRef.current.reset() : '';
    } catch (error) {
      console.error('Ошибка отправки:', error);
      setShowError(true);
    }
	};

  useEffect(() => {
    if (showSuccess || showError) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
        setShowError(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess, showError]);

	return (
		<section className={styles.volunteer}>
			<h1 className={styles.volunteer__title}>Стать волонтером</h1>
			<div className={styles.form}>
				<div className={styles.form__inner}>
					<h1 className={styles.form__title}>Анкета</h1>
					<p className={styles.form__question}>Чем я могу помочь?</p>
					<>
						{loading ? (
							<div className={styles.form__loader}>
								<Loader />
							</div>
						) : employment.length > 0 ? (
							<form
								noValidate
								onSubmit={handleSubmit(onSubmit)}
								className={styles.form__form}
							>
								<label className={styles.form__labelSelect}>
									<Controller
										name="employment_id"
										control={control}
										rules={{ required: 'Обязательное поле' }}
										render={({ field, fieldState: { error } }) => (
											<>
												<Select
													styles={selectStyles(error)}
													{...field}
													options={optionsForm} // из бека стянуть данные
													isSearchable={false}
													placeholder="Выбрать"
													value={
                            optionsForm.find((option) =>
                              option.value === Number(field.value)) || null
                          }
													onChange={(optionsForm) =>
														field.onChange(optionsForm?.value)
													}
												/>
												{error && (
													<span className={styles.form__error}>
														{error.message}
													</span>
												)}
											</>
										)}
									/>
								</label>

								{formItems.map((item: FormItem, index) => {
									const registerName = item.input.register;
									if (registerName) {
										const error = errors[registerName];
										return (
											<label
												className={`${item.label.style} ${error ? styles.form__labelRequired : ''}`}
												key={index}
											>
												{item.label.text}
												<span>{item.label.span}</span>
												<input
													className={`${item.input.style} ${error ? styles.form__inputRequired : ''}`}
													type={item.input.type}
													{...(registerName &&
														register(registerName, {
															required: item.input.required,
															pattern: {
																value: item.input.patternValue,
																message: item.input.message
															}
														}))}
													placeholder={item.input.placeholder}
												/>
												{registerName && errors[registerName] && (
													<span className={styles.form__error}>
														{errors[registerName]?.message}
													</span>
												)}
											</label>
										);
									}
									return null;
								})}
								{/* <label className={styles.form__labelCaptcha}>
							<Controller
								name="captcha"
								control={control}
								rules={{ required: 'Пройдите проверку reCAPTCHA' }}
								render={({ field }) => (
									<div>
										<ReCAPTCHA
											ref={recaptchaRef}
											sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
											onChange={(optionsForm) => field.onChange(optionsForm)}
										/>
									</div>
								)}
							/>
						</label> */}
            {/* {showSuccess || showError ? (
            {showSuccess && (
              <div className={styles.alertSuccess}>Письмо успешно отправлено!</div>
            )}
            {showError && (
              <div className={styles.alertError}>❌ Не удалось отправить письмо. Попробуйте позже.</div>
            )}
            )

            } */}
								<label className={styles.form__labelBtn}>
                  {showSuccess && (
                    <div className={styles.form__alertSuccess}>Письмо успешно отправлено!</div>
                  )}
                  {showError && (
                    <div className={styles.form__alertError}>Не удалось отправить письмо. Попробуйте позже.</div>
                  )}
                  {(!showSuccess && !showError) &&
                    <button
                      className={`${Object.keys(errors).length > 0 || errors.employment_id ? styles.btn__linkForbidden : styles.btn__link}`}
                      type="submit"
                    >
                      Отправить
                    </button>
                  }
								</label>
							</form>
						) : (
							<p>Список занятий волонтеров пуст</p>
						)}
					</>
				</div>
			</div>
		</section>
	);
};

export default Form;
