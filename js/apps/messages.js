const conversations = [

    {
        id: 1,
        name: "Yuna",
        avatar: "♡",
        status: "online",

        messages: [

            {
                sender: "them",
                text: "Are you free tonight?",
                time: "18:42"
            },

            {
                sender: "me",
                text: "I think so ♡ why?",
                time: "18:44"
            },

            {
                sender: "them",
                text: "I wanted to call you!",
                time: "18:45"
            }

        ]
    },


    {
        id: 2,
        name: "Minji",
        avatar: "✦",
        status: "last seen recently",

        messages: [

            {
                sender: "them",
                text: "good night ♡",
                time: "00:14"
            },

            {
                sender: "me",
                text: "good nighttt",
                time: "00:15"
            }

        ]
    },


    {
        id: 3,
        name: "Manager",
        avatar: "M",
        status: "work",

        messages: [

            {
                sender: "them",
                text: "Don't forget about tomorrow's meeting.",
                time: "17:20"
            },

            {
                sender: "me",
                text: "I won't, thank you!",
                time: "17:24"
            }

        ]
    }

];


let currentConversation = null;


/* =========================================
   INIT
========================================= */

export function initMessages() {

    renderConversationList();

    setupMessageForm();

    if (conversations.length > 0) {

        selectConversation(
            conversations[0].id
        );

    }

}


/* =========================================
   CONVERSATION LIST
========================================= */

function renderConversationList() {

    const list =
        document.getElementById(
            "messages-list"
        );

    if (!list) return;


    list.innerHTML = "";


    conversations.forEach(
        conversation => {

            const button =
                document.createElement(
                    "button"
                );


            button.type = "button";

            button.className =
                "messages-contact";


            if (
                currentConversation?.id ===
                conversation.id
            ) {

                button.classList.add(
                    "active"
                );

            }


            const lastMessage =
                conversation.messages[
                    conversation.messages.length - 1
                ];


            button.innerHTML = `

                <div
                    class="messages-contact-avatar-small"
                >
                    ${conversation.avatar}
                </div>

                <div
                    class="messages-contact-info"
                >

                    <span
                        class="messages-contact-name"
                    >
                        ${conversation.name}
                    </span>

                    <span
                        class="messages-contact-preview"
                    >
                        ${lastMessage.text}
                    </span>

                </div>

            `;


            button.addEventListener(
                "click",
                () => {

                    selectConversation(
                        conversation.id
                    );

                }
            );


            list.appendChild(button);

        }
    );

}


/* =========================================
   SELECT CONVERSATION
========================================= */

function selectConversation(id) {

    const conversation =
        conversations.find(
            item => item.id === id
        );


    if (!conversation) return;


    currentConversation =
        conversation;


    renderConversationList();

    renderConversation();

}


/* =========================================
   RENDER CONVERSATION
========================================= */

function renderConversation() {

    const name =
        document.getElementById(
            "messages-contact-name"
        );

    const status =
        document.getElementById(
            "messages-contact-status"
        );

    const avatar =
        document.getElementById(
            "messages-contact-avatar"
        );

    const chat =
        document.getElementById(
            "messages-chat"
        );


    if (
        !name ||
        !status ||
        !avatar ||
        !chat ||
        !currentConversation
    ) {

        return;

    }


    name.textContent =
        currentConversation.name;


    status.textContent =
        currentConversation.status;


    avatar.textContent =
        currentConversation.avatar;


    chat.innerHTML = "";


    currentConversation.messages.forEach(
        message => {

            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "message";


            element.classList.add(
                message.sender === "me"
                    ? "sent"
                    : "received"
            );


            element.innerHTML = `

                <span>
                    ${escapeHTML(
                        message.text
                    )}
                </span>

                <span
                    class="message-time"
                >
                    ${message.time}
                </span>

            `;


            chat.appendChild(
                element
            );

        }
    );


    /* Scroll to bottom */

    chat.scrollTop =
        chat.scrollHeight;

}


/* =========================================
   SEND MESSAGE
========================================= */

function setupMessageForm() {

    const form =
        document.getElementById(
            "messages-form"
        );

    const input =
        document.getElementById(
            "messages-input"
        );


    if (!form || !input) return;


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const text =
                input.value.trim();


            if (
                !text ||
                !currentConversation
            ) {

                return;

            }


            const now =
                new Date();


            const time =
                now.toLocaleTimeString(
                    "en-US",
                    {
                        hour: "2-digit",
                        minute: "2-digit"
                    }
                );


            currentConversation.messages.push({

                sender: "me",

                text: text,

                time: time

            });


            input.value = "";


            renderConversationList();

            renderConversation();

        }
    );

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        text;

    return div.innerHTML;

}