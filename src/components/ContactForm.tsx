import { useForm, Controller } from "react-hook-form";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormData, getSchema } from "@/utils/get-contact-form-schema";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ScheduleList } from "@/interfaces/schedule-list";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { DateTime } from "luxon";
import Modal from "./Modal";

interface ContactFormProps {
  scheduleList: ScheduleList[];
  refreshSchedule: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({
  scheduleList,
  refreshSchedule,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmSend, setConfirmSend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useLanguage();
  const contactFromContent = t("contactFormContent");
  const schema = getSchema(isOpen);

  // const { executeRecaptcha } = useGoogleReCaptcha();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullname: "",
      email: "",
      phone: "",
      date: new Date(),
      prefrence_location: "",
      purpose: "",
    },
  });

  const formValues = watch();
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const selectedTime = formValues.date
    ? DateTime.fromJSDate(new Date(formValues.date)) // Read as JavaScript Date
        .setZone("Australia/Sydney", { keepLocalTime: true }) // Ensure it's in Sydney time
        .toUTC() // Convert to UTC
        .setZone(userTimezone) // Convert UTC to User's Local Time
    : null;

  const onSubmitContactForm = async (data: FormData) => {
    const now = new Date();
    if (
      (now.getHours() >= 17 && isToday) ||
      data.date.getHours() >= 18 ||
      data.date.getHours() < 9
    ) {
      toast.warn("The selected time is outside of business hours.");
      return;
    }

    // if (!executeRecaptcha) {
    //   toast.warning("reCAPTCHA not ready. Please try again later.");
    //   return;
    // }

    // const recaptchaToken = await executeRecaptcha("submit_form");

    const selectedStartDate = DateTime.fromJSDate(new Date(data.date)).setZone(
      "Australia/Sydney",
      { keepLocalTime: true }
    ); // ✅ This preserves the local time

    const durationInMinutes = 30;

    // Calculate the end time (30 minutes later)
    const selectedEndDate = selectedStartDate.plus({
      minutes: durationInMinutes,
    });

    // Convert to UTC
    const selectedStartDateUTC = selectedStartDate.toUTC();
    const selectedEndDateUTC = selectedEndDate.toUTC();

    const eventSchema = {
      subject: "Customer Booking Consultant Schedule",
      body: {
        contentType: "HTML",
        content: `
          <p>This is a reminder of the client booking request.</p>
          <p><strong>Preference Location:</strong> ${
            data.prefrence_location || "Not specified"
          }</p>
          <p><strong>Purpose for Buying Estate:</strong> ${
            data.purpose || "Not specified"
          }</p>
          <p><strong>Customer Information:</strong> ${data.fullname} (${
          data.email
        })</p>
          <p><strong>Customer Phone Number:</strong> ${
            data.phone || "Not specified"
          }</p>
          <p><strong>Booking Time (Australia/Sydney):</strong> ${selectedStartDate.toFormat(
            "yyyy-MM-dd HH:mm"
          )}</p>
          <p><strong>End Time (Australia/Sydney):</strong> ${selectedEndDate.toFormat(
            "yyyy-MM-dd HH:mm"
          )}</p>
          <p><em>Note: The time below is automatically sent by Microsoft in UTC. The time in <strong>Australia/Sydney</strong> represents your local time.</em></p>
        `,
      },
      start: {
        dateTime: selectedStartDateUTC.toISO(), // Converted to UTC
        timeZone: "UTC",
      },
      end: {
        dateTime: selectedEndDateUTC.toISO(), // Converted to UTC
        timeZone: "UTC",
      },
      location: {
        displayName: "Conference Room",
      },
      attendees: [
        {
          emailAddress: {
            address: data.email,
            name: data.fullname,
          },
          type: "required",
        },
      ],
    };

    try {
      setIsLoading(true); // Start loading spinner

      const response = await fetch("/api/book-schedule", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ eventSchema }),
      });

      if (response.ok) {
        toast.success("Booking request sent successfully!");
        //Reset fields
        reset();
        // Refresh the schedule list after 3 seconds
        setTimeout(() => {
          refreshSchedule();
        }, 3000);
      } else {
        toast.error("Failed to send booking request. Please try again later.");
      }
    } catch (error) {
      toast.error("Failed to send booking request. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleModalOpen = () => {
    setModalOpen(true);
  };

  const handleConfirmSend = () => {
    setConfirmSend(true);
    setModalOpen(false);
    onSubmitContactForm(formValues);
  };

  const handleCancelSend = () => {
    setConfirmSend(false);
    setModalOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const [isToday, setIsToday] = useState(true);
  const [minTime, setMinTime] = useState(new Date());
  const [maxTime, setMaxTime] = useState(new Date());
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const maxDate = new Date(today);
  const daysUntilSunday = 14 - today.getDay();
  maxDate.setDate(today.getDate() + daysUntilSunday);

  useEffect(() => {
    // Set the minimum time based on whether the selected date is today
    setMaxTime(new Date(new Date().setHours(23, 59, 59, 59)));
    const now = new Date();
    if (now.getHours() >= 17 && isToday) {
      setMinTime(new Date(new Date().setHours(23, 59, 59, 59)));
      setMaxTime(new Date(new Date().setHours(23, 59, 59, 59)));
    } else {
      setMinTime(new Date(new Date().setHours(9, 0, 0, 0)));
      setMaxTime(new Date(new Date().setHours(17, 0, 0, 0)));
    }
  }, [isToday]);

  const filterTime = (time: Date) => {
    const dayOfWeek = time.getDay(); // Sunday is 0
    const hours = time.getHours();
    const minutes = time.getMinutes();

    // Block all times after 12 PM on Sunday
    if (dayOfWeek === 0 && (hours > 12 || (hours === 12 && minutes > 0))) {
      return false; // Disable these times
    }

    // Get the selected time in ISO format
    const selectedTimeISO = time.toISOString();

    // Iterate over the schedule list to check if the selected time falls within any range
    const isDisabled = scheduleList.some((schedule) => {
      const scheduleStartISO = new Date(schedule.start).toISOString();
      const scheduleEndISO = new Date(schedule.end).toISOString();

      // Check if the selected time is within the range
      return (
        selectedTimeISO >= scheduleStartISO && selectedTimeISO <= scheduleEndISO
      );
    });

    // Return true if the time is enabled, otherwise false
    return !isDisabled; // Disable the time if it falls within any range
  };

  /**Declare styling */
  const controlGroupClassStyling = "mb-4";
  const titleClassStyling = "inline-block w-full text-body-medium mb-2";
  const inputClassStyling =
    "inline-block w-full border border-solid border-D9D9D9 rounded py-2.5 px-4 box-border text-body-light placeholder:text-body-light  focus:border-141414 focus:outline-none active:border-141414";
  const errorClassStyling = "inline-block w-full text-C0392B mt-1 text-error";

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="justify-items-center">
            <svg
              className="animate-spin h-12 w-12 -ml-2 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              ></path>
            </svg>
            <p className="text-white mt-4 select-none">
              Processing your booking...
            </p>
          </div>
        </div>
      )}
      <ToastContainer position="top-right" autoClose={3500} />
      <form onSubmit={handleSubmit(handleModalOpen)}>
        <div className="grid grid-1 lg:grid-cols-2 lg:gap-x-4">
          <div className={`${controlGroupClassStyling}`}>
            <label className={`${titleClassStyling}`}>
              {contactFromContent.fullname}:
            </label>
            <input
              className={`${inputClassStyling}`}
              {...register("fullname")}
              placeholder={contactFromContent.placeholderFullname}
            />
            {errors.fullname && (
              <p className={`${errorClassStyling}`}>
                {errors.fullname.message}
              </p>
            )}
          </div>

          <div className={`${controlGroupClassStyling}`}>
            <label className={`${titleClassStyling}`}>
              {contactFromContent.email}:
            </label>
            <input
              className={`${inputClassStyling}`}
              {...register("email")}
              placeholder={contactFromContent.placeholderEmail}
            />
            {errors.email && (
              <p className={`${errorClassStyling}`}>{errors.email.message}</p>
            )}
          </div>

          <div className={`${controlGroupClassStyling}`}>
            <label className={`${titleClassStyling}`}>
              {contactFromContent.phone}:
            </label>
            <input
              className={`${inputClassStyling}`}
              {...register("phone")}
              placeholder={contactFromContent.placeholderPhone}
            />
            {errors.phone && (
              <p className={`${errorClassStyling}`}>{errors.phone.message}</p>
            )}
          </div>

          <div className={`${controlGroupClassStyling}`}>
            <label className={`${titleClassStyling}`}>
              {contactFromContent.date}:
            </label>
            <div className="relative ">
              <Controller
                control={control}
                name="date"
                render={({ field }) => (
                  <DatePicker
                    selected={field.value}
                    onChange={(date) => {
                      field.onChange(date);
                      //check if dated selected is today
                      setIsToday(date?.toDateString() === today.toDateString());
                    }}
                    dateFormat="dd/MM/yyyy HH:mm aa"
                    showTimeSelect
                    timeFormat="HH:mm aa"
                    timeIntervals={15} // Allow 15-minute intervals
                    minDate={today} // Restrict to dates from today
                    maxDate={maxDate}
                    minTime={minTime} // Set earliest selectable time
                    maxTime={maxTime} // Set latest selectable time
                    filterTime={filterTime}
                    placeholderText="Select a date and time"
                    className={`${inputClassStyling} w-full`}
                    calendarClassName="border rounded-lg shadow-lg min-w-330"
                    popperPlacement="bottom-start"
                  />
                )}
              />
              <Image
                src={contactFromContent.calendarIcon}
                alt="Calendar icon"
                className="absolute right-4 inset-y-1/4 pointer-events-none"
              ></Image>
            </div>
            {errors.date && (
              <p className={`${errorClassStyling}`}>{errors.date.message}</p>
            )}
          </div>
        </div>

        <div
          className={`inline-block w-full rounded-lg box-border border border-solid mt-2 ${
            isOpen ? "bg-white border-D9D9D9 pb-4" : "bg-5480A3 border-5480A3"
          }`}
        >
          <div
            onClick={toggleDropdown}
            className={`flex justify-between relative p-6 cursor-pointer select-none text-body-medium pr-3.5 ${
              isOpen ? "text-141414" : "text-white"
            }`}
          >
            <p>{contactFromContent.titleDropDown}</p>
            <Image
              src={
                isOpen
                  ? contactFromContent.bottomArrow
                  : contactFromContent.rightArrow
              }
              alt="Open dropdown icon"
            />
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              isOpen
                ? "max-h-[240px] opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-2"
            }`}
          >
            <div
              className={`pt-6 px-4 w-full transition-all duration-300 ease-out transform border-t border-D9D9D9`}
            >
              <div className={`${controlGroupClassStyling}`}>
                <label className={`${titleClassStyling}`}>
                  {contactFromContent.time}:
                </label>
                <input
                  className={`${inputClassStyling}`}
                  placeholder={contactFromContent.placeholderTime}
                  {...register("prefrence_location")}
                />
                {errors.prefrence_location && (
                  <p className={`${errorClassStyling}`}>
                    {errors.prefrence_location.message}
                  </p>
                )}
              </div>
              <div>
                <label className={`${titleClassStyling}`}>
                  {contactFromContent.purpose}:
                </label>
                <textarea
                  rows={3}
                  className={`${inputClassStyling}`}
                  placeholder={contactFromContent.placeholderPurpose}
                  {...register("purpose")}
                ></textarea>
                {errors.purpose && (
                  <p className={`${errorClassStyling}`}>
                    {errors.purpose.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="text-body text-8C8C8C my-8">
          {contactFromContent.captcha}
        </p>
        <button
          type="submit"
          className="inline-block w-full text-center text-body-medium md:text-141414 text-white py-2.5 px-4.5 border rounded border-solid md:border-141414 border-5480A3 hover:text-white hover:bg-5480A3 hover:border-5480A3 md:bg-transparent bg-5480A3  transition-colors duration-300 ease-in-out"
        >
          {contactFromContent.submit}
        </button>
      </form>
      <Modal
        open={modalOpen}
        onClose={handleCancelSend}
        title="Confirm Your Booking"
        footer={
          <div className="flex justify-end space-x-2">
            <button
              onClick={handleCancelSend}
              className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmSend}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              Confirm & Send
            </button>
          </div>
        }
      >
        {/* Modal Body */}
        {selectedTime && (
          <>
            <p className="text-body text-141414">
              The time you selected is originally in{" "}
              <strong>Australia/Sydney</strong>:
              <br />
              <strong>
                {DateTime.fromJSDate(new Date(formValues.date))
                  .setZone("Australia/Sydney", { keepLocalTime: true })
                  .toFormat("yyyy-MM-dd HH:mm")}
              </strong>{" "}
              (Australia/Sydney)
            </p>

            <p className="text-body text-141414 mt-2">
              When converted to your local timezone (
              <strong>{userTimezone}</strong>), it will be:
              <br />
              <strong>{selectedTime.toFormat("yyyy-MM-dd HH:mm")}</strong> (
              {userTimezone})
            </p>
          </>
        )}

        <p className="text-body-medium text-gray-600 mt-4">
          Please confirm if you want to proceed with this booking.
        </p>
      </Modal>
    </>
  );
};
export default ContactForm;
