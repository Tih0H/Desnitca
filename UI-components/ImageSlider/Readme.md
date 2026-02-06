## Внедрение и использоавние слайдера на странице или в компоненте страницы

Слайдер изображений на нашем проекте реализован с использованием библиотеки [Swiper](https://swiperjs.com/), и перед использованием можно ознакомиться с разделами [getting started](https://swiperjs.com/get-started) и [Demos](https://swiperjs.com/demos).

### Документация компонента

1. Имя и расположение компонета слайдера: `@/UI-components/ImageSlider/ImageSlider`. <br>
2. Структура компонента:

```
<div className={styles.sliderWrapper}>
  {(navigationType === SLIDER_NAVIGATION_TYPE.sidearrows ||
  navigationType === SLIDER_NAVIGATION_TYPE.default) &&
    <NavigationArrowPrev
      navigationType={navigationType}
      isDisabled={isBeginning}
      onClick={handlePrevious}
    />
  }
  <Swiper
    slidesPerView={slidesPerView}
    centeredSlides={isCentered}
    slidesPerGroup={getSlidesPerGroup()}
    modules={[FreeMode, Navigation, Pagination, EffectFade]}
    effect={getEffect()}
    mousewheel={true}
    freeMode={true}
    pagination={
      navigationType === SLIDER_NAVIGATION_TYPE.timetable
      ? false
      : {clickable: true}}
    spaceBetween={spaceBetween}
    className={styles.swiperSlider}

    onSlideChange={handleSlideChange}
    onSwiper={setSwiperRef}
    onResize={() => calculateTotalSteps()}
  >
    {props.children}
    {navigationType === SLIDER_NAVIGATION_TYPE.timetable &&
      <SwiperNavigation
        slidesPerView={Math.floor(slidesPerView)}
        activeIndex={activeIndex}
        totalSlides={totalSteps}
        navigationType={navigationType}
        navigationText={
          (items as ITimeTableItems[]).map(item => item.month)
        }
        isElementEvenTimeTableNavOption={props.isElementEvenTimeTableNavOption}
      />
    }
  </Swiper>
  {(navigationType === SLIDER_NAVIGATION_TYPE.sidearrows ||
  navigationType === SLIDER_NAVIGATION_TYPE.default) &&
    <NavigationArrowNext
      navigationType={navigationType}
      isDisabled={isEnd}
      onClick={handleNext}
    />
  }
</div>
```
Итак, сначала идет
* обертка - тэг `<div>` c классом `sliderWrapper`
* Компонент стрелки навигации `NavigationArrowPrev` для возврата на предыдущий слайд
* Библиотечный компонент `Swiper` с набором свойств и передаваемых опций
* Компонент `children`, которй вам будет необходимо внедрить
* Дополнительный компонент навигации `SwiperNavigation`, который также принимает ряд опций (*сейчас используется для навигации на странице* `Расписание Богослужений` *и вероятно будет произведен рефакторинг этого компонента*)
* Компонент стрелки навигации `NavigationArrowNext` для пролистывания слайдов вперед

3. Пропсы <br>
Компонент Swiper принимает следующие пропсы:
    * `items`(обязательный) - массив объектов получаемых с бэка (должен содержать id), необходим для получения длины массива (*возможен рефакторинг этого пропса*)
    * `children`(обязательный) - компонент верстки, вставляемый в вашем компоненте
    * `options`(не обязательный) - объект опций, содержащий следующие позиции
        * `slidesPerView` - число слайдов которое необходимо показать (тип - `number`). . По умолчанию - `1`
        * `spaceBetween` - расстояние между слайдами, аналог css своства `gap` (тип - `number`)
        * `isCentered` - булевое свойство, необходимое для центровки слайдов. Применяется когда значение `slidesPerView` не целое число. По умолчанию - `false`
        *  `navigationType` - тип навигации, принимает enum `SLIDER_NAVIGATION_TYPE` можно выбрать между значением `default` (расположенные под вьюпортом желтые кнопки стрелок и пагинация между ними), `sidearrows` (аналогичный дефолтному варианту, но с кнопками навигации по бокам) или `timetable` (текст и синяя круглая кнопка с стрелкой внутри)
        * `isFade` - булевое свойство, заменяющее анимацию листания на мгновенное изменение (сейчас применяется только в компоненте расписания богослужений) <br>

        к примеру, объект `options` может выглядеть так:
    ```
    const slidesPerView = isScreenMobile
      ? 1.5
      : isScreenTablet
        ? 3
        : 4;

    const spaceBetween = isScreenTablet ? 46.5 : 25;
    const isCentered = isScreenMobile ? true : false;

    const sliderOptions = {
      slidesPerView: slidesPerView,
      spaceBetween: spaceBetween,
      isCentered: isCentered,
    }
    ```

    или так
    ```
    const sliderOptions = {
      slidesPerView: 1,
      spaceBetween: 0,
      navigationType: SLIDER_NAVIGATION_TYPE.timetable,
      isFade: true,
    }
    ```

    * `styles` (обязательный) - объект стилей, содержащий следующие обязательные позиции
        * `sliderWrapper` - стили для `<div>` обертки (**ВАЖНО!:** *для корректной визуализации навигации необходимо добавить этому элементу* `css` *свойство*<br> `position: relative;`)
        * `swiperSlider` - стили, которые принимает библиотечный компонент `<Swiper />` <br>

        к примеру этот объект может выглядеть так:
    ```
    const sliderClassNames = {
      sliderWrapper: style.mySliderWrapper,
      swiperSlider: style.mySwiper,
    }
    ```
    * `isElementEvenTimeTableNavOption` - булевое свойство, используемое сейчас только в одном месте, для настройки стилей навигации слайдера на странице расписания богослужений (*возможно будет рефакторинг*)


### Начало работы и интеграция:

1. Убедитесь, что установлена необходимая зависимость в package.json (Например - `"swiper": "^11.1.14",`) а библиотека Swiper корректно установлена и работает. В противном случае:
    * чтобы инициализировать зависимость введите в терминале команду `npm i`
    * чтобы установить swiper введите в терминале команду `npm install swiper`
2. Импортируйте компонент слайдера в свой компонент или страницу: `import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';`;
3. Импортируйте комонент библиотеки - SwiperSlide: `import { SwiperSlide } from 'swiper/react';`;
4. Вставте в свою верстку тэг `<ImageSlider></SwiperSlide>` и передайте необходимые пропсы (`items`, `options`, `styles`)
5. В качестве `children`, между тэгами вставьте верстку состояющую из слайдов (может быть как простым компонентом `Image`, так и сложным компонентом). При этом каждый слайд должен быть обернут в компонент `<SwiperSlide></SwiperSlide>`<br>
Например так:
```
<ImageSlider
  items={images}
  options={sliderOptions}
  styles={sliderClassNames}
>
  {images.map((item) => (
    <SwiperSlide key={item.id} className={styles.mySwiperImageWrapper}>
      <Image
        key={item.id}
        src={item.image}
        alt={item.title}
        className={styles.swiperImg}
      />
    </SwiperSlide>
  ))}
</ImageSlider>
```

6. Настройте необходимые `css` стили
7. Все готово!
