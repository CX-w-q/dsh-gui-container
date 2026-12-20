// 30-viewer.js — read-only snapshot viewer for DSH 模拟容器.
// Visual language mirrors real DSH Desktop 0.2.1-rc.2 (sidebar, conversation header,
// chat column, markdown, process rows, composer); all data stays read-only.

// Real DSH wordmark artwork (reference: dsh-sidebar.html [data-slot="sidebar.brand.mark"] / [data-slot="sidebar.brand.name"])
const DGC_BRAND_MARK_SVG = "<svg width=\"24\" height=\"17.6580310880829\" viewBox=\"0 0 23.16 17.04\" fill=\"none\" aria-hidden=\"true\"><path d=\"M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z\" fill=\"currentColor\"></path></svg";
const DGC_BRAND_NAME_SVG = "<svg width=\"156\" height=\"24\" viewBox=\"26 0 156 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M68.416 18.2447H67.0501V16.1272H68.416C69.2619 16.1272 70.1166 15.9163 70.6671 15.3304C71.2181 14.7444 71.426 13.8455 71.426 12.9471C71.426 12.0487 71.2268 11.1498 70.6671 10.5643C70.1083 9.97831 69.2619 9.76744 68.416 9.76744C67.5701 9.76744 66.7154 9.97831 66.1639 10.5643C65.6129 11.1503 65.4049 12.0487 65.4049 12.9471V21.6435H63.009V7.6582H65.4049V8.54883H65.8442C65.8918 8.49393 65.9394 8.44728 65.9875 8.40064C66.5871 7.85353 67.5049 7.6582 68.4072 7.6582C69.8212 7.6582 71.2341 8.00998 72.1607 8.98662C73.0868 9.96325 73.4143 11.4632 73.4143 12.9558C73.4143 14.4485 73.0785 15.9406 72.1607 16.925C71.2424 17.9094 69.8212 18.2457 68.416 18.2457V18.2447Z\" fill=\"currentColor\"></path><path d=\"M31.9551 8.03497H33.3204V10.1525H31.9551C31.1087 10.1525 30.2545 10.3633 29.7035 10.9493C29.1525 11.5353 28.945 12.4342 28.945 13.3326C28.945 14.231 29.1447 15.1294 29.7035 15.7154C30.2623 16.3014 31.1087 16.5122 31.9551 16.5122C32.8015 16.5122 33.6562 16.3014 34.2072 15.7154C34.7582 15.1294 34.9657 14.231 34.9657 13.3326V4.62842H37.3611V18.6219H34.9657V17.7313H34.5264C34.4783 17.7857 34.4307 17.8329 34.3826 17.8795C33.7835 18.4261 32.8652 18.6219 31.9629 18.6219C30.5494 18.6219 29.136 18.2707 28.2099 17.294C27.2838 16.3174 26.9563 14.817 26.9563 13.3248C26.9563 11.8327 27.2916 10.34 28.2099 9.35561C29.136 8.37898 30.5494 8.03497 31.9551 8.03497Z\" fill=\"currentColor\"></path><path d=\"M49.3786 13.1431V13.9948H42.9984V12.2996H47.2305C47.1348 11.6825 46.9113 11.1043 46.5119 10.682C45.9371 10.0727 45.0503 9.85409 44.1723 9.85409C43.2943 9.85409 42.4076 10.0727 41.8328 10.682C41.258 11.2913 41.05 12.2213 41.05 13.1435C41.05 14.0658 41.2575 15.003 41.8328 15.6046C42.4076 16.2061 43.2939 16.433 44.1723 16.433C45.0508 16.433 45.9371 16.2143 46.5119 15.6046C46.5916 15.5186 46.6635 15.4248 46.7354 15.331H49.0992C48.8918 16.0657 48.5643 16.7299 48.0691 17.2454C47.111 18.2531 45.6339 18.6205 44.1723 18.6205C42.7108 18.6205 41.2337 18.2609 40.2755 17.2454C39.3174 16.2299 38.9661 14.6828 38.9661 13.1435C38.9661 11.6043 39.3096 10.0494 40.2755 9.04168C41.242 8.03396 42.7108 7.66663 44.1723 7.66663C45.6339 7.66663 47.111 8.02618 48.0691 9.04168C49.0351 10.0572 49.3786 11.6043 49.3786 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M61.4045 13.1431V13.9948H55.0243V12.2996H59.2564C59.1602 11.6825 58.9372 11.1043 58.5378 10.682C57.963 10.0727 57.0762 9.85409 56.1982 9.85409C55.3202 9.85409 54.4335 10.0727 53.8587 10.682C53.2839 11.2913 53.0759 12.2213 53.0759 13.1435C53.0759 14.0658 53.2834 15.003 53.8587 15.6046C54.4335 16.2061 55.3202 16.433 56.1982 16.433C57.0762 16.433 57.963 16.2143 58.5378 15.6046C58.6179 15.5186 58.6894 15.4248 58.7608 15.331H61.1251C60.9171 16.0657 60.5897 16.7299 60.0945 17.2454C59.1364 18.2531 57.6593 18.6205 56.1982 18.6205C54.7372 18.6205 53.2596 18.2609 52.3014 17.2454C51.3432 16.2299 50.9919 14.6828 50.9919 13.1435C50.9919 11.6043 51.3355 10.0494 52.3014 9.04168C53.2678 8.03396 54.7367 7.66663 56.1982 7.66663C57.6598 7.66663 59.1364 8.02618 60.0945 9.04168C61.061 10.0572 61.4045 11.6043 61.4045 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M80.242 18.6214C81.7035 18.6214 83.1801 18.4105 84.1383 17.809C85.0965 17.2075 85.4482 16.2931 85.4482 15.3869C85.4482 14.4807 85.1042 13.5585 84.1383 12.9647C83.1801 12.371 81.703 12.1518 80.242 12.1518C79.6186 12.1518 79.0438 12.0658 78.6366 11.8394C78.2294 11.6047 78.0778 11.2534 78.0778 10.9017C78.0778 10.5499 78.2216 10.1908 78.6366 9.9639C79.0438 9.72921 79.6749 9.65147 80.2973 9.65147C80.9198 9.65147 81.5509 9.73747 81.9591 9.9639C82.3663 10.1986 82.5179 10.5499 82.5179 10.9017H84.9531C84.9531 9.99499 84.6421 9.07327 83.7719 8.47951C82.9017 7.88576 81.5679 7.66663 80.2424 7.66663C78.9169 7.66663 77.5837 7.8775 76.713 8.47951C75.8427 9.08104 75.5308 9.99499 75.5308 10.9017C75.5308 11.8083 75.8423 12.73 76.713 13.3238C77.5832 13.9176 78.9165 14.1367 80.2424 14.1367C80.929 14.1367 81.688 14.2227 82.1428 14.4491C82.5985 14.676 82.7579 15.0351 82.7579 15.3869C82.7579 15.7387 82.5985 16.0977 82.1428 16.3246C81.688 16.5511 80.9931 16.6371 80.3066 16.6371C79.62 16.6371 78.9169 16.5511 78.4694 16.3246C78.0224 16.0982 77.8543 15.7387 77.8543 15.3869H75.0435C75.0435 16.2935 75.3865 17.2153 76.3534 17.809C77.3194 18.4028 78.7809 18.6214 80.2424 18.6214H80.242Z\" fill=\"currentColor\"></path><path d=\"M97.4733 13.1431V13.9948H91.0932V12.2996H95.3252C95.23 11.6825 95.006 11.1043 94.6071 10.682C94.0313 10.0727 93.1456 9.85409 92.2666 9.85409C91.3876 9.85409 90.5018 10.0727 89.927 10.682C89.3522 11.2913 89.1452 12.2213 89.1452 13.1435C89.1452 14.0658 89.3522 15.003 89.927 15.6046C90.5018 16.2061 91.3886 16.433 92.2666 16.433C93.1446 16.433 94.0313 16.2143 94.6071 15.6046C94.6863 15.5186 94.7587 15.4248 94.8301 15.331H97.1935C96.9855 16.0657 96.6585 16.7299 96.1639 17.2454C95.2057 18.2531 93.7281 18.6205 92.2666 18.6205C90.805 18.6205 89.3284 18.2609 88.3703 17.2454C87.4121 16.2299 87.0613 14.6828 87.0613 13.1435C87.0613 11.6043 87.4043 10.0494 88.3703 9.04168C89.3367 8.03396 90.806 7.66663 92.2666 7.66663C93.7272 7.66663 95.2057 8.02618 96.1639 9.04168C97.1298 10.0572 97.4729 11.6043 97.4729 13.1435L97.4733 13.1431Z\" fill=\"currentColor\"></path><path d=\"M109.499 13.1431V13.9948H103.119V12.2996H107.351C107.256 11.6825 107.032 11.1043 106.632 10.682C106.057 10.0727 105.172 9.85409 104.293 9.85409C103.414 9.85409 102.528 10.0727 101.953 10.682C101.378 11.2913 101.17 12.2213 101.17 13.1435C101.17 14.0658 101.378 15.003 101.953 15.6046C102.528 16.2061 103.415 16.433 104.293 16.433C105.171 16.433 106.057 16.2143 106.632 15.6046C106.712 15.5186 106.784 15.4248 106.856 15.331H109.22C109.012 16.0657 108.685 16.7299 108.19 17.2454C107.231 18.2531 105.754 18.6205 104.293 18.6205C102.831 18.6205 101.355 18.2609 100.396 17.2454C99.4382 16.2299 99.0864 14.6828 99.0864 13.1435C99.0864 11.6043 99.4295 10.0494 100.396 9.04168C101.362 8.03396 102.832 7.66663 104.293 7.66663C105.754 7.66663 107.231 8.02618 108.19 9.04168C109.156 10.0572 109.499 11.6043 109.499 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M113.5 4.62817H111.104V18.6217H113.5V4.62817Z\" fill=\"currentColor\"></path><path d=\"M117.589 12.8154L121.517 18.6208H118.554L114.625 12.8154L118.554 8.15088H121.517L117.589 12.8154Z\" fill=\"currentColor\"></path><g clip-path=\"url(#dgc-wordmark-whale-clip)\"><path d=\"M23.0584 4.95203C22.8129 4.83203 22.7074 5.06103 22.5639 5.17704C22.5149 5.21454 22.4734 5.26354 22.4319 5.30854C22.0734 5.69155 21.6543 5.94306 21.1073 5.91306C20.3073 5.86806 19.6243 6.11957 19.0203 6.73158C18.8918 5.97706 18.4652 5.52655 17.8162 5.23754C17.4767 5.08753 17.1332 4.93703 16.8952 4.61052C16.7292 4.37801 16.6837 4.11901 16.6007 3.8635C16.5477 3.70949 16.4952 3.55199 16.3177 3.52549C16.1252 3.49549 16.0497 3.65699 15.9742 3.792C15.6722 4.34401 15.5552 4.95203 15.5667 5.56805C15.5932 6.95359 16.1782 8.05712 17.3407 8.84215C17.4727 8.93215 17.5067 9.02215 17.4652 9.15366C17.3857 9.42416 17.2917 9.68667 17.2087 9.95718C17.1557 10.1297 17.0767 10.1677 16.8917 10.0922C16.2537 9.82568 15.7027 9.43117 15.2156 8.95465C14.3891 8.15513 13.6416 7.2726 12.7096 6.58158C12.4906 6.42007 12.2716 6.27007 12.045 6.12707C11.094 5.20354 12.1696 4.44502 12.4186 4.35501C12.6791 4.26101 12.5091 3.938 11.6675 3.942C10.826 3.9455 10.056 4.22751 9.07446 4.60302C8.93096 4.65952 8.77995 4.70052 8.62545 4.73452C7.73492 4.56552 6.80989 4.52802 5.84386 4.63702C4.02481 4.83953 2.57177 5.69955 1.50373 7.1676C0.220694 8.93215 -0.0813148 10.9372 0.288196 13.0283C0.676708 15.2323 1.80174 17.0569 3.53029 18.4834C5.32285 19.9625 7.38741 20.6875 9.74298 20.5485C11.1735 20.466 12.7661 20.2745 14.5626 18.7539C15.0156 18.9795 15.4912 19.0695 16.2797 19.137C16.8872 19.1935 17.4722 19.107 17.9252 19.013C18.6347 18.8629 18.5857 18.2059 18.3292 18.0854C16.2497 17.1169 16.7062 17.5109 16.2912 17.1919C17.3477 15.9419 18.9618 13.7198 19.4598 10.6942C19.5088 10.3602 19.5713 9.88968 19.5638 9.61917C19.5598 9.45417 19.5978 9.39016 19.7863 9.37116C20.3073 9.31116 20.8128 9.16866 21.2773 8.91315C22.6249 8.17713 23.1684 6.96809 23.2964 5.51905C23.3154 5.29754 23.2924 5.06853 23.0584 4.95203ZM11.3165 17.9954C9.30097 16.4109 8.32344 15.8894 7.91992 15.9119C7.54241 15.9344 7.61042 16.3664 7.69342 16.6479C7.78042 16.9259 7.89342 17.1174 8.05193 17.3614C8.16143 17.5229 8.23694 17.7629 7.94243 17.9434C7.29341 18.3449 6.16487 17.8084 6.11187 17.7819C4.79833 17.0084 3.7003 15.9874 2.92628 14.5908C2.17875 13.2468 1.74474 11.8047 1.67324 10.2657C1.65424 9.89418 1.76374 9.76267 2.13375 9.69517C2.62077 9.60517 3.12278 9.58617 3.6093 9.65767C5.66636 9.95818 7.41741 10.8777 8.88545 12.3348C9.72348 13.1643 10.3575 14.1558 11.0105 15.1243C11.705 16.1529 12.4521 17.1329 13.4036 17.9364C13.7396 18.2179 14.0076 18.4319 14.2641 18.5899C13.4906 18.6764 12.1996 18.6949 11.3165 17.9964V17.9954ZM12.2826 11.7817C12.2826 11.6167 12.4146 11.4852 12.5806 11.4852C12.6181 11.4852 12.6521 11.4927 12.6826 11.5037C12.7241 11.5187 12.7621 11.5412 12.7921 11.5752C12.8451 11.6277 12.8751 11.7027 12.8751 11.7817C12.8751 11.9467 12.7431 12.0782 12.5771 12.0782C12.4111 12.0782 12.2826 11.9467 12.2826 11.7817ZM15.2831 13.3208C15.0906 13.3998 14.8981 13.4673 14.7131 13.4748C14.4261 13.4898 14.1131 13.3733 13.9431 13.2308C13.6791 13.0093 13.4901 12.8853 13.4111 12.4988C13.3771 12.3338 13.3961 12.0782 13.4261 11.9317C13.4941 11.6162 13.4186 11.4137 13.1961 11.2297C13.0151 11.0797 12.7846 11.0382 12.5316 11.0382C12.4371 11.0382 12.3506 10.9967 12.2861 10.9632C12.1806 10.9107 12.0936 10.7792 12.1766 10.6177C12.2031 10.5652 12.3316 10.4377 12.3616 10.4152C12.7051 10.2197 13.1011 10.2837 13.4676 10.4302C13.8071 10.5692 14.0641 10.8242 14.4336 11.1847C14.8111 11.6202 14.8791 11.7402 15.0941 12.0672C15.2641 12.3228 15.4186 12.5853 15.5247 12.8858C15.5887 13.0733 15.5057 13.2268 15.2831 13.3208Z\" fill=\"currentColor\"></path></g><rect x=\"129.348\" y=\"5.5\" width=\"52\" height=\"14\" rx=\"2\" fill=\"currentColor\"></rect><g clip-path=\"url(#dgc-wordmark-badge-clip)\"><path d=\"M132.848 8.93205H134.08V16.137H132.848V8.93205ZM136.5 8.93205H137.732V16.137H136.5V8.93205ZM133.365 13.024V11.99H137.193V13.024H133.365Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M140.397 14.432L140.672 13.453H143.202L143.532 14.432H140.397ZM140.287 16.137H139.055L141.277 8.93205H142.201L142.146 9.74605L140.947 13.915H140.969L140.287 16.137ZM145.039 16.137H143.741L143.07 13.948L143.081 13.937L141.871 9.74605L141.926 8.93205H142.817L145.039 16.137Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M146.846 8.93205H149.068C149.852 8.93205 150.443 9.11538 150.839 9.48205C151.235 9.84138 151.433 10.3327 151.433 10.956C151.433 11.22 151.396 11.4657 151.323 11.693C151.249 11.9204 151.125 12.1257 150.949 12.309C150.773 12.4924 150.531 12.65 150.223 12.782C149.922 12.9067 149.541 13.0057 149.079 13.079V13.321H146.846V12.639L148.023 12.485C148.631 12.4044 149.09 12.298 149.398 12.166C149.706 12.034 149.915 11.8764 150.025 11.693C150.135 11.5024 150.19 11.2934 150.19 11.066C150.19 10.6994 150.083 10.417 149.871 10.219C149.658 10.021 149.324 9.92205 148.87 9.92205H146.846V8.93205ZM146.395 8.93205H147.627V16.137H146.395V8.93205ZM151.917 16.093V16.137H150.366L149.024 14.322C148.87 14.1094 148.73 13.9407 148.606 13.816C148.481 13.684 148.345 13.5887 148.199 13.53C148.052 13.464 147.872 13.42 147.66 13.398C147.447 13.3687 147.176 13.3504 146.846 13.343V13.145H149.079C149.233 13.211 149.368 13.2844 149.486 13.365C149.61 13.4457 149.735 13.5447 149.86 13.662C149.992 13.7794 150.138 13.937 150.3 14.135L151.917 16.093Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M153.58 9.57005L153.591 8.93205H154.46L157.584 15.51V16.137H156.704L153.58 9.57005ZM158.024 16.137H156.968L156.88 8.93205H158.024V16.137ZM154.24 16.137H153.096V8.93205H154.152L154.24 16.137Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M159.963 8.93205H161.206V16.137H159.963V8.93205ZM160.095 9.96605V8.93205H164.858V9.96605H160.095ZM160.095 16.137V15.103H164.902V16.137H160.095ZM160.095 13.013V11.99H164.374V13.013H160.095Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M169.052 15.257C169.543 15.257 169.895 15.1654 170.108 14.982C170.328 14.7987 170.438 14.5457 170.438 14.223C170.438 14.047 170.405 13.8967 170.339 13.772C170.273 13.6474 170.152 13.5337 169.976 13.431C169.807 13.321 169.558 13.2147 169.228 13.112L168.491 12.881C167.846 12.6757 167.38 12.4044 167.094 12.067C166.808 11.7297 166.665 11.3007 166.665 10.78C166.665 10.428 166.76 10.1017 166.951 9.80105C167.142 9.50038 167.428 9.25838 167.809 9.07505C168.19 8.89172 168.663 8.80005 169.228 8.80005C169.631 8.80005 169.998 8.82938 170.328 8.88805C170.665 8.93938 171.039 9.01638 171.45 9.11905L171.274 10.175C170.834 10.0504 170.442 9.96238 170.097 9.91105C169.76 9.85238 169.463 9.82305 169.206 9.82305C168.737 9.82305 168.403 9.90738 168.205 10.076C168.007 10.2374 167.908 10.439 167.908 10.681C167.908 10.857 167.941 11.0147 168.007 11.154C168.073 11.286 168.19 11.407 168.359 11.517C168.535 11.627 168.784 11.7334 169.107 11.836L169.866 12.078C170.526 12.276 170.995 12.5327 171.274 12.848C171.553 13.156 171.692 13.585 171.692 14.135C171.692 14.5604 171.589 14.9344 171.384 15.257C171.179 15.5797 170.878 15.8327 170.482 16.016C170.093 16.1994 169.609 16.291 169.03 16.291C168.627 16.291 168.212 16.247 167.787 16.159C167.362 16.071 166.9 15.9427 166.401 15.774L166.665 14.718C167.156 14.894 167.6 15.0297 167.996 15.125C168.399 15.213 168.751 15.257 169.052 15.257Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M175.809 15.257C176.3 15.257 176.652 15.1654 176.865 14.982C177.085 14.7987 177.195 14.5457 177.195 14.223C177.195 14.047 177.162 13.8967 177.096 13.772C177.03 13.6474 176.909 13.5337 176.733 13.431C176.564 13.321 176.315 13.2147 175.985 13.112L175.248 12.881C174.603 12.6757 174.137 12.4044 173.851 12.067C173.565 11.7297 173.422 11.3007 173.422 10.78C173.422 10.428 173.517 10.1017 173.708 9.80105C173.899 9.50038 174.185 9.25838 174.566 9.07505C174.947 8.89172 175.42 8.80005 175.985 8.80005C176.388 8.80005 176.755 8.82938 177.085 8.88805C177.422 8.93938 177.796 9.01638 178.207 9.11905L178.031 10.175C177.591 10.0504 177.199 9.96238 176.854 9.91105C176.517 9.85238 176.22 9.82305 175.963 9.82305C175.494 9.82305 175.16 9.90738 174.962 10.076C174.764 10.2374 174.665 10.439 174.665 10.681C174.665 10.857 174.698 11.0147 174.764 11.154C174.83 11.286 174.947 11.407 175.116 11.517C175.292 11.627 175.541 11.7334 175.864 11.836L176.623 12.078C177.283 12.276 177.752 12.5327 178.031 12.848C178.31 13.156 178.449 13.585 178.449 14.135C178.449 14.5604 178.346 14.9344 178.141 15.257C177.936 15.5797 177.635 15.8327 177.239 16.016C176.85 16.1994 176.366 16.291 175.787 16.291C175.384 16.291 174.969 16.247 174.544 16.159C174.119 16.071 173.657 15.9427 173.158 15.774L173.422 14.718C173.913 14.894 174.357 15.0297 174.753 15.125C175.156 15.213 175.508 15.257 175.809 15.257Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path></g><defs><clipPath id=\"dgc-wordmark-whale-clip\"><rect width=\"23.16\" height=\"17.0435\" fill=\"white\" transform=\"translate(0.141602 3.52185)\"></rect></clipPath><clipPath id=\"dgc-wordmark-badge-clip\"><rect width=\"46\" height=\"14\" fill=\"white\" transform=\"translate(132.348 5.5)\"></rect></clipPath></defs></svg";

// ── read-only viewer (DSH Desktop 0.2.1-rc.2 look-alike) ────────────────────
// Layout, typography and spacing follow the real DSH Desktop UI (measured from
// the live client: 280px sidebar, 76px conversation header, centered chat
// column, 20px-radius user bubble, 14/24 markdown, compact process rows and a
// disabled look-alike composer). Everything still reads from the read-only
// snapshot API; nothing in this file writes or loads external content.

function vText(zh, en) {
  return t('nav.overview') === '概览' ? zh : en;
}

function formatClock(ms) {
  if (!ms) return '';
  try {
    return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(new Date(ms));
  } catch {
    return '';
  }
}

function firstLine(text, max = 180) {
  const line = String(text || '')
    .split('\n')
    .map((part) => part.trim())
    .find(Boolean) || '';
  return truncateOneLine(line, max);
}

function envIconName(env) {
  if (env?.kind === 'live') return 'terminal';
  if (env?.kind === 'snapshot') return 'camera';
  if (env?.kind === 'inbox') return 'down';
  return 'container';
}

function toolInfo(item) {
  const name = String(item?.name || 'tool');
  const n = name.toLowerCase();
  if (/bash|shell|terminal|pwsh|exec|command|cmd/.test(n)) return { icon: 'terminal', title: vText('运行命令', 'Run command') };
  if (/write|create|save/.test(n)) return { icon: 'edit', title: vText('写入文件', 'Write file') };
  if (/edit|patch|replace|apply/.test(n)) return { icon: 'edit', title: vText('编辑文件', 'Edit file') };
  if (/read|view|cat|open/.test(n)) return { icon: 'book', title: vText('读取文件', 'Read file') };
  if (/grep|glob|search|find/.test(n)) return { icon: 'search', title: vText('搜索', 'Search') };
  if (/present|show|display/.test(n)) return { icon: 'image', title: vText('展示文件', 'Present files') };
  if (/screenshot|image/.test(n)) return { icon: 'image', title: vText('查看图片', 'View image') };
  if (/web|fetch|http|browse/.test(n)) return { icon: 'external', title: vText('读取网页', 'Fetch page') };
  return { icon: 'tool', title: name };
}

function summarizeTool(item) {
  const raw = String(item?.arguments || '');
  if (!raw.trim()) return '';
  try {
    const value = JSON.parse(raw);
    if (value && typeof value === 'object') {
      if (typeof value.description === 'string' && value.description.trim()) return value.description.trim();
      if (typeof value.command === 'string' && value.command.trim()) return value.command.replace(/\s+/g, ' ').trim();
      if (Array.isArray(value.files)) {
        const names = value.files
          .map((entry) => (typeof entry === 'string' ? entry : entry && (entry.path || entry.file || entry.name)) || '')
          .filter(Boolean)
          .map((entry) => basename(entry) || entry);
        if (names.length) return names.join(', ');
      }
      if (typeof value.file_path === 'string' && value.file_path.trim()) return value.file_path.trim();
      if (typeof value.path === 'string' && value.path.trim()) return value.path.trim();
      if (typeof value.pattern === 'string' && value.pattern.trim()) return value.pattern.trim();
      if (typeof value.query === 'string' && value.query.trim()) return value.query.trim();
      if (typeof value.url === 'string' && value.url.trim()) return value.url.trim();
      const first = Object.entries(value).find(([, entry]) => typeof entry === 'string' || typeof entry === 'number');
      if (first) return `${first[0]}: ${first[1]}`;
      return JSON.stringify(value);
    }
    return String(value);
  } catch {
    return raw.replace(/\s+/g, ' ').trim();
  }
}

function useEnvResource(envId, path) {
  const [state, setState] = useState({ loading: true, error: '', data: null });
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    let alive = true;
    setState((previous) => ({ ...previous, loading: true, error: '' }));
    apiRequest(`/api/envs/${encodeURIComponent(envId)}${path}`)
      .then((data) => {
        if (alive) setState({ loading: false, error: '', data });
      })
      .catch((error) => {
        if (alive) setState({ loading: false, error: error.message, data: null });
      });
    return () => {
      alive = false;
    };
  }, [envId, path, reloadKey]);
  return { ...state, reload: () => setReloadKey((value) => value + 1) };
}

function buildSessionGroups(data, search) {
  const map = new Map();
  const addGroup = (ws) => {
    const key = (ws && (ws.path || ws.id)) || 'unassigned';
    if (!map.has(key)) {
      map.set(key, {
        key,
        id: ws?.id || key,
        title: ws?.title || basename(ws?.path) || t('manager.envList'),
        path: ws?.path || '',
        sessions: [],
      });
    }
    return map.get(key);
  };
  for (const ws of data.workspaces || []) addGroup(ws);
  for (const session of data.sessions || []) {
    const ws = session.workspace || { id: 'unassigned', title: t('manager.envList'), path: '' };
    addGroup(ws).sessions.push(session);
  }
  const needle = String(search || '').trim().toLowerCase();
  const groups = [];
  for (const group of map.values()) {
    const sessions = needle
      ? group.sessions.filter((session) =>
          [session.title, session.cwd, group.title, group.path, session.id]
            .filter(Boolean)
            .some((value) => String(value).toLowerCase().includes(needle)),
        )
      : group.sessions;
    if (sessions.length > 0) groups.push({ ...group, sessions });
  }
  return groups;
}

// ── sidebar: real DSH sidebar layout (280px, brand row, 新会话, panels, 工作区 tree, footer) ──

function ViewerSidebar({ env, envs, data, view, sessionId, search, onSearch, groups, onSession, onNav, onToggleSwitch, switchOpen, onExit, onManage }) {
  const panels = [
    ['plugins', 'plugins', 'nav.plugins'],
    ['skills', 'skill', 'nav.skills'],
    ['settings', 'settings', 'nav.settings'],
    ['overview', 'book', 'nav.overview'],
  ];
  const newSessionHint = vText('只读快照 · 不会创建新会话', 'Read-only snapshot · new sessions are disabled');
  const exitLabel = vText('退出只读快照', 'Exit read-only snapshot');
  return h(
    'aside',
    { className: 'dgc-fake-sidebar', 'aria-label': t('app.title') },
    h(
      'div',
      { className: 'dgc-fake-logo-row' },
      h(
        'span',
        { className: 'dgc-fake-brand', 'aria-hidden': true, title: vText('只读快照 · DSH Desktop 模拟界面', 'Read-only snapshot · simulated DSH Desktop UI') },
        h('span', { className: 'dgc-fake-brand-mark', dangerouslySetInnerHTML: { __html: DGC_BRAND_MARK_SVG } }),
        h('span', { className: 'dgc-fake-brand-name', dangerouslySetInnerHTML: { __html: DGC_BRAND_NAME_SVG } }),
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'dgc-fake-icon-btn dgc-fake-exit',
          'aria-label': exitLabel,
          title: exitLabel,
          onClick: onExit,
        },
        h(Icon, { name: 'exit', size: 16 }),
      ),
    ),
    h(
      'button',
      {
        type: 'button',
        className: 'dgc-fake-new',
        title: newSessionHint,
        'aria-disabled': 'true',
        onClick: () => notify(newSessionHint),
      },
      h(Icon, { name: 'plus', size: 14, strokeWidth: 1.5 }),
      h('span', { className: 'dgc-fake-new-label' }, vText('新会话', 'New session')),
    ),
    h(
      'nav',
      { className: 'dgc-fake-panels', 'aria-label': vText('面板', 'Panels') },
      panels.map(([key, icon, labelKey]) =>
        h(
          'button',
          {
            key,
            type: 'button',
            className: `dgc-fake-nav-item ${view === key ? 'is-active' : ''}`,
            onClick: () => onNav(key),
            title: t(labelKey),
            'aria-label': t(labelKey),
            'aria-current': view === key ? 'page' : undefined,
          },
          h(Icon, { name: icon, size: 16 }),
          h('span', { className: 'dgc-fake-nav-label' }, t(labelKey)),
        ),
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'dgc-fake-nav-item dgc-fake-nav-manage',
          onClick: onManage,
          title: t('nav.manage'),
          'aria-label': t('nav.manage'),
        },
        h(Icon, { name: 'container', size: 16 }),
        h('span', { className: 'dgc-fake-nav-label' }, t('nav.manage')),
      ),
    ),
    h(
      'div',
      { className: 'dgc-fake-workspace' },
      h(
        'div',
        { className: 'dgc-fake-section-head' },
        h('span', { className: 'dgc-fake-section-label' }, vText('工作区', 'Workspaces')),
        h(
          'label',
          { className: `dgc-fake-search ${search ? 'has-value' : ''}` },
          h(Icon, { name: 'search', size: 13 }),
          h('input', {
            type: 'search',
            value: search,
            placeholder: t('viewer.searchPlaceholder'),
            onChange: (event) => onSearch(event.target.value),
            'aria-label': t('viewer.searchPlaceholder'),
          }),
        ),
      ),
      h(
        'div',
        { className: 'dgc-fake-sessions', role: 'list', 'aria-label': vText('会话', 'Sessions') },
        data.loading
          ? h('div', { className: 'dgc-fake-side-note' }, h(Icon, { name: 'refresh', size: 15 }), t('viewer.loadingSessions'))
          : data.error
            ? h('div', { className: 'dgc-fake-side-note dgc-error-text' }, h(Icon, { name: 'warning', size: 15 }), data.error)
            : groups.length === 0
              ? h('div', { className: 'dgc-fake-side-note' }, h(Icon, { name: 'chat', size: 15 }), t(search.trim() ? 'viewer.noMatch' : 'viewer.noSessions'))
              : groups.map((group) =>
                  h(
                    'section',
                    { className: 'dgc-fake-group', key: group.key },
                    h(
                      'div',
                      { className: 'dgc-fake-group-head', title: group.path || group.title },
                      h(Icon, { name: 'workspace', size: 15 }),
                      h('span', { className: 'dgc-fake-group-title' }, group.title),
                    ),
                    group.sessions.map((session) =>
                      h(
                        'button',
                        {
                          key: `${session.home || ''}-${session.id}`,
                          type: 'button',
                          className: `dgc-fake-session ${view === 'chat' && sessionId === session.id ? 'is-active' : ''}`,
                          onClick: () => onSession(session),
                          title: `${session.title || session.id}\n${session.cwd || ''}`,
                        },
                        h('span', { className: 'dgc-fake-session-dot', 'aria-hidden': true }),
                        h('span', { className: 'dgc-fake-session-title' }, session.title || session.id),
                        session.subagentCount
                          ? h('span', { className: 'dgc-fake-session-subs' }, `+${session.subagentCount}`)
                          : null,
                        h('span', { className: 'dgc-fake-session-time' }, formatRelative(session.updatedAt)),
                      ),
                    ),
                  ),
                ),
      ),
    ),
    h(
      'div',
      { className: 'dgc-fake-foot' },
      h(
        'button',
        {
          type: 'button',
          className: `dgc-fake-switch ${switchOpen ? 'is-open' : ''}`,
          onClick: onToggleSwitch,
          'aria-haspopup': 'dialog',
          'aria-expanded': switchOpen ? 'true' : 'false',
          title: t('nav.userSwitch'),
        },
        h('span', { className: 'dgc-fake-switch-icon' }, h(Icon, { name: envIconName(env), size: 16 })),
        h(
          'span',
          { className: 'dgc-fake-switch-text' },
          h('strong', null, env?.title || t('viewer.homeTitle')),
          h('span', { className: 'dgc-fake-switch-sub' }, `${env ? `${kindLabel(env.kind)} · ` : ''}${vText('只读快照', 'Read-only snapshot')} · ${t('nav.userSwitch')}`),
        ),
        h(Icon, { name: 'chevronDown', size: 14 }),
      ),
      h(
        'div',
        { className: 'dgc-fake-foot-note' },
        h(
          'span',
          { className: 'dgc-fake-foot-ro', title: vText('只读快照 · 不会写入源数据', 'Read-only snapshot · source is never written') },
          h(Icon, { name: 'lock', size: 12 }),
          h('span', null, vText('只读快照 · 不写入源数据', 'Read-only · never writes')),
        ),
        h(
          'button',
          { type: 'button', className: 'dgc-fake-exit-link', onClick: onExit, title: exitLabel },
          vText('退出', 'Exit'),
        ),
      ),
    ),
  );
}

function ViewerEnvMenu({ envs, currentEnvId, onClose, onReadonly, onLive }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return h(
    React.Fragment,
    null,
    h('div', {
      className: 'dgc-viewer-menu-backdrop',
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) onClose();
      },
    }),
    h(
      'section',
      { className: 'dgc-viewer-env-menu', role: 'dialog', 'aria-label': t('nav.userSwitch') },
      h(
        'header',
        { className: 'dgc-switch-menu-head' },
        h('div', null, h('h3', null, t('nav.userSwitch')), h('p', { className: 'dgc-muted' }, t('menu.hint'))),
        h(IconButton, { icon: 'close', label: t('common.close'), onClick: onClose }),
      ),
      h(
        'div',
        { className: 'dgc-switch-menu-list' },
        envs.map((env) =>
          h(
            'div',
            { className: `dgc-menu-row ${env.id === currentEnvId ? 'is-current' : ''}`, key: env.id },
            h(
              'button',
              {
                type: 'button',
                className: 'dgc-menu-row-main',
                onClick: () => (env.kind === 'live' ? onLive(env) : onReadonly(env)),
                title: env.root,
              },
              h(
                'span',
                { className: `dgc-menu-icon dgc-menu-icon-${kindClass(env.kind)}` },
                h(Icon, { name: envIconName(env), size: 16 }),
              ),
              h(
                'span',
                { className: 'dgc-menu-row-text' },
                h('span', { className: 'dgc-menu-row-title' }, env.title || basename(env.root)),
                h(
                  'span',
                  { className: 'dgc-menu-row-sub' },
                  h(Badge, { tone: kindClass(env.kind) }, kindLabel(env.kind)),
                  env.kind === 'live'
                    ? h(Badge, { tone: env.live?.running ? 'success' : 'neutral', dot: Boolean(env.live?.running) }, env.live?.running ? t('badge.running') : t('badge.stopped'))
                    : h(Badge, { tone: 'readonly' }, t('badge.readonly')),
                  env.id === currentEnvId ? h(Badge, { tone: 'current' }, t('badge.current')) : null,
                ),
              ),
              h(Icon, { name: env.kind === 'live' ? 'external' : 'chevronRight', size: 14, className: 'dgc-menu-row-arrow' }),
            ),
            env.kind === 'live'
              ? h(
                  'button',
                  { type: 'button', className: 'dgc-menu-readonly', onClick: () => onReadonly(env), title: t('manager.liveReadOnly') },
                  h(Icon, { name: 'lock', size: 12 }),
                  h('span', null, t('menu.readonly')),
                )
              : null,
          ),
        ),
      ),
      h(
        'footer',
        { className: 'dgc-switch-menu-foot' },
        h(
          Button,
          {
            variant: 'secondary',
            icon: 'container',
            onClick: () => {
              onClose();
              closeViewer();
              selectContainerPanel();
            },
          },
          t('nav.manage'),
        ),
      ),
    ),
  );
}

function ViewerOverlay() {
  const state = useStore();
  if (!state.viewerOpen) return null;
  return renderPortal(
    h(ViewerShell, { envId: state.viewerEnvId, view: state.viewerView, sessionId: state.viewerSessionId }),
  );
}

function ViewerShell({ envId, view, sessionId }) {
  const state = useStore();
  const env = state.envs.find((item) => item.id === envId) || null;
  const [data, setData] = useState({ envId: '', loading: true, error: '', sessions: [], workspaces: [], homes: [] });
  const [search, setSearch] = useState('');
  const [switchOpen, setSwitchOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    setData({ envId, loading: true, error: '', sessions: [], workspaces: [], homes: [] });
    setSearch('');
    apiRequest(`/api/envs/${encodeURIComponent(envId)}/sessions`)
      .then((response) => {
        if (!alive) return;
        setData({
          envId,
          loading: false,
          error: '',
          sessions: response.sessions || [],
          workspaces: response.workspaces || [],
          homes: response.homes || [],
        });
      })
      .catch((error) => {
        if (!alive) return;
        setData({ envId, loading: false, error: error.message, sessions: [], workspaces: [], homes: [] });
      });
    return () => {
      alive = false;
    };
  }, [envId, reloadKey]);

  // While a newly selected environment is loading, the previous env's list is
  // still in state. Treat it as stale: never auto-pick a session from it (that
  // used to leave the viewer on the old session id after an env switch).
  const fresh = data.envId === envId ? data : { envId, loading: true, error: '', sessions: [], workspaces: [], homes: [] };

  useEffect(() => {
    if (fresh.loading || fresh.error || !state.viewerAuto) return;
    const first = fresh.sessions[0];
    setStore({
      viewerAuto: false,
      ...(first ? { viewerView: 'chat', viewerSessionId: first.id } : { viewerView: 'overview', viewerSessionId: '' }),
    });
  }, [fresh.loading, fresh.error, fresh.sessions, state.viewerAuto]);

  useEffect(() => {
    setSwitchOpen(false);
  }, [envId]);

  const groups = useMemo(() => buildSessionGroups(fresh, search), [fresh, search]);

  function switchReadonly(target) {
    setSwitchOpen(false);
    setStore({
      viewerEnvId: target.id,
      viewerView: 'overview',
      viewerSessionId: '',
      viewerAuto: true,
    });
  }

  function chooseNav(nextView) {
    setSwitchOpen(false);
    if (nextView === 'chat') {
      setStore({ viewerView: 'chat', viewerAuto: !store.viewerSessionId });
    } else {
      setStore({ viewerView: nextView });
    }
  }

  function manage() {
    setSwitchOpen(false);
    closeViewer();
    selectContainerPanel();
  }

  let main = null;
  if (!env) {
    main = h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 24 }), h('p', null, t('error.unknown')));
  } else if (fresh.loading) {
    main = h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 24 }), h('p', null, t('viewer.loadingSessions')));
  } else if (fresh.error) {
    main = h(
      'div',
      { className: 'dgc-viewer-error' },
      h(Icon, { name: 'warning', size: 24 }),
      h('p', null, fresh.error),
      h(Button, { variant: 'secondary', icon: 'refresh', onClick: () => setReloadKey((value) => value + 1) }, t('common.retry')),
    );
  } else if (view === 'plugins') {
    main = h(PluginsView, { envId: env.id, env });
  } else if (view === 'skills') {
    main = h(SkillsView, { envId: env.id, env });
  } else if (view === 'settings') {
    main = h(SettingsView, { envId: env.id, env });
  } else if (view === 'chat' && sessionId) {
    main = h(ChatPane, { envId: env.id, sessionId, env, key: `${env.id}:${sessionId}`, onNav: chooseNav });
  } else {
    main = h(OverviewPane, {
      env,
      data: fresh,
      onOpenLatest: () => {
        const first = fresh.sessions[0];
        if (first) setStore({ viewerView: 'chat', viewerSessionId: first.id, viewerAuto: false });
      },
      onNav: (next) => chooseNav(next),
    });
  }

  return h(
    'div',
    { className: 'dgc-viewer-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('app.title') },
    h(StyleTag),
    h(ViewerSidebar, {
      env,
      envs: state.envs,
      data: fresh,
      view,
      sessionId,
      search,
      onSearch: setSearch,
      groups,
      onSession: (session) => {
        setSwitchOpen(false);
        setStore({ viewerView: 'chat', viewerSessionId: session.id, viewerAuto: false });
      },
      onNav: chooseNav,
      onToggleSwitch: () => setSwitchOpen((value) => !value),
      switchOpen,
      onExit: () => {
        setSwitchOpen(false);
        closeViewer();
      },
      onManage: manage,
    }),
    h('main', { className: 'dgc-viewer-main' }, main),
    switchOpen
      ? h(ViewerEnvMenu, {
          envs: state.envs,
          currentEnvId: envId,
          onClose: () => setSwitchOpen(false),
          onReadonly: switchReadonly,
          onLive: (target) => {
            setSwitchOpen(false);
            openLiveEnv(target);
          },
        })
      : null,
  );
}

// ── shared page chrome for overview / plugins / skills / settings ──────────

function PaneHead({ eyebrow, eyebrowIcon, title, description, actions }) {
  return h(
    'header',
    { className: 'dgc-pane-head' },
    h(
      'div',
      { className: 'dgc-pane-head-text' },
      eyebrow
        ? h('div', { className: 'dgc-pane-eyebrow' }, h(Icon, { name: eyebrowIcon || 'lock', size: 12 }), eyebrow)
        : null,
      h('h2', null, title),
      description ? h('p', { className: 'dgc-pane-desc' }, description) : null,
    ),
    actions ? h('div', { className: 'dgc-pane-actions' }, actions) : null,
  );
}

function ReadonlyBadge() {
  return h(Badge, { tone: 'readonly' }, h(Icon, { name: 'lock', size: 11 }), vText('只读快照', 'Read-only snapshot'));
}

function OverviewPane({ env, data, onOpenLatest, onNav }) {
  const summaryState = useEnvSummary(env.id, 0);
  const summary = summaryState.summary;
  const latest = data.sessions[0];
  const isLive = env.kind === 'live';
  const stats = [
    [formatNumber(data.sessions.length), t('viewer.sessionsCount'), vText('会话总数', 'Total sessions')],
    [formatNumber(data.workspaces.length), t('manager.summary.workspaces'), ''],
    [formatNumber(data.homes.length), t('viewer.homes'), ''],
    [formatNumber(summary?.skills), t('manager.summary.skills'), ''],
    [formatNumber(summary?.enabledPlugins), t('manager.summary.plugins'), ''],
  ];
  return h(
    'div',
    { className: 'dgc-pane dgc-overview' },
    h(PaneHead, {
      eyebrow: vText('只读快照容器', 'Read-only snapshot container'),
      eyebrowIcon: 'lock',
      title: env.title || basename(env.root),
      description: t('viewer.homeDesc'),
      actions: h(
        React.Fragment,
        null,
        h(ReadonlyBadge),
        latest ? h(Button, { variant: 'primary', icon: 'chat', onClick: onOpenLatest }, t('viewer.openLatest')) : null,
      ),
    }),
    h(
      'div',
      { className: 'dgc-pane-body' },
      h(
        'div',
        { className: 'dgc-overview-badges' },
        h(Badge, { tone: kindClass(env.kind) }, kindLabel(env.kind)),
        isLive
          ? h(Badge, { tone: env.live?.running ? 'success' : 'neutral', dot: Boolean(env.live?.running) }, env.live?.running ? t('badge.running') : t('badge.stopped'))
          : null,
        h('span', { className: 'dgc-muted' }, env.profile ? `${t('viewer.profile')}：${env.profile}` : ''),
      ),
      h(
        'div',
        { className: 'dgc-stat-strip' },
        stats.map(([value, label], index) =>
          h(
            'div',
            { className: 'dgc-stat', key: index },
            h('strong', null, value),
            h('span', null, label),
          ),
        ),
      ),
      h(
        'div',
        { className: 'dgc-overview-grid' },
        h(
          'section',
          { className: 'dgc-vcard dgc-overview-card' },
          h('h4', null, t('viewer.source')),
          h('p', { className: 'dgc-path-text', title: env.root }, env.root),
          env.profile ? h('p', { className: 'dgc-muted dgc-overview-line' }, `${t('viewer.profile')}：${env.profile}`) : null,
          data.homes.length > 1 || data.homes[0] !== env.root
            ? h(
                'div',
                { className: 'dgc-home-list' },
                h('span', { className: 'dgc-muted' }, t('viewer.homes')),
                data.homes.map((home) => h('code', { key: home, title: home }, home)),
              )
            : null,
          isLive ? h('p', { className: 'dgc-hint' }, h(Icon, { name: 'info', size: 13 }), t('menu.liveHint')) : null,
        ),
        h(
          'section',
          { className: 'dgc-vcard dgc-overview-card' },
          h('h4', null, vText('只读说明', 'Read-only notice')),
          h(
            'p',
            { className: 'dgc-overview-line dgc-muted' },
            vText(
              '会话、插件、技能与设置均来自静态快照；这里的按钮只用于查看，不会写回源目录，也不会加载外部插件或技能。',
              'Sessions, plugins, skills and settings come from a static snapshot. Controls here only navigate; nothing is written back or loaded from external sources.',
            ),
          ),
          h(
            'div',
            { className: 'dgc-overview-shortcuts' },
            h(Button, { variant: 'secondary', icon: 'plugins', onClick: () => onNav('plugins') }, t('nav.plugins')),
            h(Button, { variant: 'secondary', icon: 'skill', onClick: () => onNav('skills') }, t('nav.skills')),
            h(Button, { variant: 'secondary', icon: 'settings', onClick: () => onNav('settings') }, t('nav.settings')),
          ),
        ),
      ),
    ),
  );
}

// ── chat ───────────────────────────────────────────────────────────────────

function ReadOnlyComposer({ meta }) {
  const modelLabel = [meta.provider, meta.model].filter(Boolean).join(' / ');
  const messages = (meta.userMessages || 0) + (meta.assistantMessages || 0);
  return h(
    'div',
    {
      className: 'dgc-composer-seat',
      role: 'note',
      'aria-label': vText('只读输入区：不会发送消息', 'Read-only composer: nothing is sent'),
    },
    h(
      'div',
      { className: 'dgc-composer-card', 'aria-hidden': 'true' },
      h(
        'div',
        { className: 'dgc-composer-input' },
        h('span', { className: 'dgc-composer-placeholder' }, vText('只读快照 · 不会发送消息', 'Read-only snapshot · messages are not sent')),
      ),
      h(
        'div',
        { className: 'dgc-composer-row' },
        h(
          'div',
          { className: 'dgc-composer-left' },
          h('span', { className: 'dgc-composer-add' }, h(Icon, { name: 'plus', size: 15 })),
          h('span', { className: 'dgc-composer-mode' }, h(Icon, { name: 'lock', size: 12 }), vText('只读查看', 'Read-only')),
        ),
        h(
          'div',
          { className: 'dgc-composer-right' },
          modelLabel ? h('span', { className: 'dgc-composer-model', title: modelLabel }, modelLabel) : null,
          meta.reasoningEffort ? h('span', { className: 'dgc-composer-effort' }, meta.reasoningEffort) : null,
          h('span', { className: 'dgc-composer-send' }, h(Icon, { name: 'lock', size: 15 })),
        ),
      ),
    ),
    h(
      'div',
      { className: 'dgc-composer-status' },
      h(
        'span',
        { className: 'dgc-composer-stat' },
        `${t('viewer.stats.turns')} ${formatNumber(meta.turns)} · ${t('viewer.stats.tools')} ${formatNumber(meta.toolCalls)} · ${t('viewer.stats.messages')} ${formatNumber(messages)}`,
      ),
      meta.totalTokens ? h('span', { className: 'dgc-composer-stat' }, `${t('viewer.stats.tokens')} ${formatNumber(meta.totalTokens)}`) : null,
      meta.updatedAt || meta.createdAt ? h('span', { className: 'dgc-composer-stat' }, formatDate(meta.updatedAt || meta.createdAt)) : null,
    ),
  );
}

function ChatPane({ envId, sessionId, env, onNav }) {
  const [state, setState] = useState({ loading: true, error: '', meta: null, items: [], start: 0, total: 0, hasMore: false });
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const scrollRef = useRef(null);
  const preserveRef = useRef(null);

  useEffect(() => {
    let alive = true;
    preserveRef.current = null;
    setState({ loading: true, error: '', meta: null, items: [], start: 0, total: 0, hasMore: false });
    apiRequest(`/api/envs/${encodeURIComponent(envId)}/sessions/${encodeURIComponent(sessionId)}?limit=30`)
      .then((data) => {
        if (!alive) return;
        setState({
          loading: false,
          error: '',
          meta: data.meta,
          items: data.items || [],
          start: data.start,
          total: data.total,
          hasMore: Boolean(data.hasMore),
        });
      })
      .catch((error) => {
        if (!alive) return;
        setState({ loading: false, error: error.message, meta: null, items: [], start: 0, total: 0, hasMore: false });
      });
    return () => {
      alive = false;
    };
  }, [envId, sessionId, reloadKey]);

  useEffect(() => {
    if (!state.loading && state.meta && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.loading, state.meta]);

  React.useLayoutEffect(() => {
    if (preserveRef.current && scrollRef.current) {
      const previous = preserveRef.current;
      preserveRef.current = null;
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight - previous.height + previous.top;
    }
  }, [state.items]);

  async function loadOlder() {
    if (loadingOlder || !state.hasMore) return;
    if (scrollRef.current) {
      preserveRef.current = { height: scrollRef.current.scrollHeight, top: scrollRef.current.scrollTop };
    }
    setLoadingOlder(true);
    try {
      const data = await apiRequest(
        `/api/envs/${encodeURIComponent(envId)}/sessions/${encodeURIComponent(sessionId)}?before=${state.start}&limit=30`,
      );
      setState((previous) => ({
        ...previous,
        items: [...(data.items || []), ...previous.items],
        start: data.start,
        total: data.total,
        hasMore: Boolean(data.hasMore),
      }));
    } catch (error) {
      preserveRef.current = null;
      notify(error.message);
    } finally {
      setLoadingOlder(false);
    }
  }

  if (state.loading) {
    return h('div', { className: 'dgc-pane dgc-chat-pane' }, h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 22 }), h('p', null, t('viewer.loadingSession'))));
  }
  if (state.error) {
    return h(
      'div',
      { className: 'dgc-pane dgc-chat-pane' },
      h(
        'div',
        { className: 'dgc-viewer-error' },
        h(Icon, { name: 'warning', size: 22 }),
        h('p', null, state.error),
        h(Button, { variant: 'secondary', icon: 'refresh', onClick: () => setReloadKey((value) => value + 1) }, t('common.retry')),
      ),
    );
  }
  const meta = state.meta || {};
  const title = meta.title || sessionId;
  return h(
    'div',
    { className: 'dgc-chat' },
    h(
      'header',
      { className: 'dgc-chat-head' },
      h(
        'div',
        { className: 'dgc-chat-title-row' },
        h(
          'div',
          { className: 'dgc-chat-title-cluster' },
          h(
            'h2',
            {
              className: 'dgc-chat-title',
              title: [title, meta.cwd || '', formatDate(meta.createdAt || meta.updatedAt)].filter(Boolean).join('\n'),
            },
            title,
          ),
          h(
            'div',
            { className: 'dgc-chat-head-actions' },
            meta.cwd
              ? h(
                  'span',
                  { className: 'dgc-chat-chip dgc-chat-cwd', title: `${t('viewer.cwd')}：${meta.cwd}` },
                  h(Icon, { name: 'folder', size: 13 }),
                  h('span', { className: 'dgc-chat-chip-text' }, meta.cwd),
                )
              : null,
            meta.agentPreset
              ? h(
                  'span',
                  { className: 'dgc-chat-chip', title: vText('智能体预设', 'Agent preset') },
                  h(Icon, { name: 'skill', size: 13 }),
                  h('span', { className: 'dgc-chat-chip-text' }, meta.agentPreset === 'standard' ? vText('标准模式', 'Standard') : meta.agentPreset),
                )
              : null,
          ),
        ),
        h('div', { className: 'dgc-chat-head-utilities' }, h('span', { className: 'dgc-chat-ro', title: t('viewer.readOnly') }, h(Icon, { name: 'lock', size: 12 }), vText('只读快照', 'Read-only'))),
      ),
      h(
        'div',
        { className: 'dgc-chat-tabs', role: 'tablist', 'aria-label': vText('会话视图', 'Conversation views') },
        h('button', { type: 'button', role: 'tab', 'aria-selected': 'true', className: 'dgc-chat-tab is-active' }, vText('对话', 'Conversation')),
        h('button', { type: 'button', role: 'tab', 'aria-selected': 'false', className: 'dgc-chat-tab', onClick: () => onNav && onNav('overview') }, t('nav.overview')),
      ),
    ),
    h(
      'div',
      { className: 'dgc-chat-body' },
      h(
        'div',
        { className: 'dgc-chat-scroll', ref: scrollRef },
        h(
          'div',
          { className: 'dgc-chat-column' },
          state.hasMore
            ? h(
                'div',
                { className: 'dgc-load-earlier' },
                h(
                  'button',
                  { type: 'button', className: 'dgc-load-earlier-btn', onClick: loadOlder, disabled: loadingOlder },
                  loadingOlder ? t('viewer.loadingEarlier') : vText('加载更早', 'Load earlier'),
                ),
              )
            : null,
          state.items.length === 0
            ? h('div', { className: 'dgc-chat-empty' }, h(Icon, { name: 'chat', size: 22 }), h('p', null, t('viewer.noSession')))
            : h(
                'div',
                { className: 'dgc-chat-list' },
                buildChatFlow(state.items).map((block) => {
                  if (block.kind === 'user') return h(ChatUserItem, { key: block.key, envId, item: block.item });
                  if (block.kind === 'process') return h(ChatProcessGroup, { key: block.key, envId, group: block });
                  if (block.kind === 'answer') return h(ChatAnswerItem, { key: block.key, item: block.item });
                  return h(ChatNoticeItem, { key: block.key, item: block.item });
                }),
              ),
          h('div', { className: 'dgc-chat-end', 'aria-hidden': true }),
        ),
      ),
      h(ReadOnlyComposer, { meta }),
    ),
  );
}

function ChatUserItem({ envId, item }) {
  const text = String(item.text || '');
  const hasText = Boolean(text.trim());
  const clock = formatClock(item.time);
  return h(
    'article',
    { className: 'dgc-chat-item dgc-chat-user' },
    h(
      'div',
      { className: 'dgc-user-row' },
      h(
        'div',
        { className: 'dgc-user-stack' },
        item.images?.length
          ? h(
              'div',
              { className: 'dgc-image-grid dgc-user-images' },
              item.images.map((image, index) => h(ReadOnlyImage, { key: `${image.attachmentId}-${index}`, envId, image })),
            )
          : null,
        hasText ? h('div', { className: 'dgc-user-bubble' }, h('span', { className: 'dgc-user-text' }, text)) : null,
        item.truncated ? h('span', { className: 'dgc-truncated' }, t('viewer.truncated')) : null,
      ),
      clock || hasText
        ? h(
            'div',
            { className: 'dgc-user-actions' },
            clock ? h('span', { className: 'dgc-user-time' }, clock) : null,
            hasText
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'dgc-user-copy',
                    title: t('common.copy'),
                    'aria-label': t('common.copy'),
                    onClick: () => {
                      copyText(text).then((ok) => notify(ok ? t('common.copied') : t('common.copy')));
                    },
                  },
                  h(Icon, { name: 'copy', size: 15 }),
                )
              : null,
          )
        : null,
    ),
  );
}

// Real DSH folds each turn's steps (reasoning, tool calls, intermediate text)
// behind one process row and leaves only the final response visible. Snapshot
// items are linear, so group the run of non-user items of a turn here and pick
// the last text-bearing assistant message as that turn's visible response.
function buildChatFlow(items) {
  const flow = [];
  let i = 0;
  while (i < items.length) {
    const item = items[i];
    if (item.type === 'user') {
      flow.push({ kind: 'user', key: `u-${item.index}`, item });
      i += 1;
      continue;
    }
    if (item.type === 'notice') {
      flow.push({ kind: 'notice', key: `n-${item.index}`, item });
      i += 1;
      continue;
    }
    const turn = Number(item.turn) || 0;
    const run = [];
    while (i < items.length) {
      const next = items[i];
      if (next.type === 'user' || next.type === 'notice') break;
      if ((Number(next.turn) || 0) !== turn) break;
      run.push(next);
      i += 1;
    }
    let answerIndex = -1;
    for (let k = run.length - 1; k >= 0; k -= 1) {
      if (run[k].type === 'assistant' && String(run[k].text || '').trim()) {
        answerIndex = k;
        break;
      }
    }
    const answer = answerIndex >= 0 ? run[answerIndex] : null;
    const processItems = run.filter((_, k) => k !== answerIndex);
    if (answer && String(answer.reasoning || '').trim()) {
      // The response's own reasoning still belongs to the folded process.
      processItems.push({ ...answer, text: '', textTruncated: false });
    }
    if (processItems.length) {
      flow.push({
        kind: 'process',
        key: turn ? `p-${turn}` : `p-${processItems[0].index}`,
        turn,
        items: processItems,
        hasAnswer: Boolean(answer),
      });
    }
    if (answer) flow.push({ kind: 'answer', key: `a-${answer.index}`, item: answer });
  }
  return flow;
}

function SparkIcon({ size = 14 }) {
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 16 16',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.1,
      strokeLinejoin: 'round',
      'aria-hidden': true,
      focusable: false,
    },
    h('path', { d: 'M6.8 1.9c.48 2.9 1.7 4.1 4.6 4.6-2.9.5-4.12 1.7-4.6 4.6-.48-2.9-1.7-4.1-4.6-4.6 2.9-.5 4.12-1.7 4.6-4.6Z' }),
    h('path', { d: 'M12.4 9.3c.26 1.55.9 2.2 2.45 2.45-1.55.26-2.19.9-2.45 2.45-.26-1.55-.9-2.19-2.45-2.45 1.55-.25 2.19-.9 2.45-2.45Z' }),
  );
}

function ChatProcessGroup({ envId, group }) {
  const ref = useRef(null);
  const toolCount = group.items.filter((it) => it.type === 'tool').length;
  const stepSet = new Set();
  for (const it of group.items) {
    if (it.step) stepSet.add(it.step);
  }
  const stepCount = stepSet.size || group.items.length;
  useEffect(() => {
    // A turn without a final response (the snapshot stopped mid-turn) starts
    // expanded, like the running process in real DSH; history stays folded.
    if (!group.hasAnswer && ref.current) ref.current.open = true;
  }, [group.hasAnswer]);
  const tail = `${stepCount} ${vText('步', 'steps')}${toolCount ? ` · ${toolCount} ${vText('次工具调用', 'tool calls')}` : ''}`;
  const label = group.hasAnswer ? `${vText('已完成', 'Completed')} · ${tail}` : `${vText('处理过程', 'Process')} · ${tail}`;
  return h(
    'details',
    {
      className: 'dgc-process',
      ref,
      'data-turn': group.turn || undefined,
      'data-has-answer': group.hasAnswer ? 'true' : 'false',
    },
    h(
      'summary',
      { title: vText('展开 / 收起处理过程', 'Show / hide process') },
      h('span', { className: 'dgc-process-leading' }, h(SparkIcon, { size: 14 })),
      h('span', { className: 'dgc-process-label' }, label),
      h(Icon, { name: 'chevronDown', size: 14, className: 'dgc-process-chevron' }),
    ),
    h(
      'div',
      { className: 'dgc-process-body' },
      group.items.map((it) => {
        if (it.type === 'tool') return h(ChatToolItem, { key: it.index, envId, item: it });
        if (it.type === 'assistant') return h(ChatAssistantItem, { key: it.index, item: it });
        return h(ChatNoticeItem, { key: it.index, item: it });
      }),
    ),
  );
}

function ChatAnswerItem({ item }) {
  const text = String(item.text || '');
  if (!text.trim()) return null;
  return h(
    'article',
    { className: 'dgc-chat-item dgc-chat-answer' },
    h('div', { className: 'dgc-assistant-text' }, h(Markdown, { text })),
    item.textTruncated ? h('span', { className: 'dgc-truncated' }, t('viewer.truncated')) : null,
  );
}

function ChatAssistantItem({ item }) {
  const text = String(item.text || '');
  const hasText = Boolean(text.trim());
  const reasoning = String(item.reasoning || '');
  const hasReasoning = Boolean(reasoning.trim());
  if (!hasText && !hasReasoning) return null;
  return h(
    'div',
    { className: 'dgc-chat-step' },
    hasReasoning
      ? h(
          'details',
          { className: 'dgc-thinking' },
          h(
            'summary',
            { title: vText('展开 / 收起思考过程', 'Show / hide reasoning') },
            h('span', { className: 'dgc-thinking-leading' }, h(Icon, { name: 'brain', size: 14, strokeWidth: 1.5 })),
            h('span', { className: 'dgc-thinking-title' }, vText('思考', 'Thinking')),
            h('span', { className: 'dgc-thinking-dot', 'aria-hidden': true }),
            h('span', { className: 'dgc-thinking-summary' }, firstLine(reasoning)),
            h(Icon, { name: 'chevronDown', size: 14, className: 'dgc-details-chevron' }),
          ),
          h(
            'div',
            { className: 'dgc-thinking-body' },
            h(Markdown, { text: reasoning, className: 'dgc-thinking-md' }),
            item.reasoningTruncated ? h('span', { className: 'dgc-truncated' }, t('viewer.truncated')) : null,
          ),
        )
      : null,
    hasText ? h('div', { className: 'dgc-assistant-text' }, h(Markdown, { text })) : null,
    item.textTruncated ? h('span', { className: 'dgc-truncated' }, t('viewer.truncated')) : null,
  );
}

function ChatToolItem({ envId, item }) {
  const info = toolInfo(item);
  const summary = summarizeTool(item);
  const result = item.result;
  const failed = Boolean(result?.isError);
  const name = item.name || 'tool';
  return h(
    'details',
    {
      className: `dgc-tool-card ${failed ? 'is-error' : ''}`,
      title: `${name}${item.turn ? ` · ${t('viewer.turn', { n: item.turn })}` : ''}`,
    },
    h(
      'summary',
      { className: 'dgc-tool-summary' },
      h('span', { className: 'dgc-tool-leading' }, h(Icon, { name: info.icon, size: 14, strokeWidth: 1.5 })),
      h('span', { className: 'dgc-tool-title' }, info.title),
      summary ? h('span', { className: 'dgc-tool-sep', 'aria-hidden': true }) : null,
      summary ? h('span', { className: 'dgc-tool-brief' }, truncateOneLine(summary, 180)) : null,
      failed ? h('span', { className: 'dgc-tool-fail' }, t('viewer.toolError')) : null,
      h(Icon, { name: 'chevronDown', size: 14, className: 'dgc-details-chevron' }),
    ),
    h(
      'div',
      { className: 'dgc-tool-body' },
      h(
        'div',
        { className: 'dgc-tool-meta' },
        `${item.turn ? `${t('viewer.turn', { n: item.turn })} · ` : ''}${item.step ? `${vText('步骤', 'step')} ${item.step} · ` : ''}${name}`,
      ),
      item.arguments
        ? h(
            'div',
            { className: 'dgc-tool-section' },
            h('span', { className: 'dgc-tool-label' }, t('viewer.arguments')),
            h('pre', { className: 'dgc-tool-pre' }, h('code', null, prettyArgs(item.arguments))),
          )
        : null,
      result
        ? h(
            'div',
            { className: 'dgc-tool-section' },
            h(
              'span',
              { className: 'dgc-tool-label' },
              t('viewer.result'),
              result.truncated ? h('span', { className: 'dgc-truncated dgc-tool-truncated' }, t('viewer.truncated')) : null,
            ),
            result.text ? h('pre', { className: 'dgc-tool-pre dgc-tool-result-pre' }, h('code', null, result.text)) : null,
            result.images?.length
              ? h(
                  'div',
                  { className: 'dgc-image-grid' },
                  result.images.map((image, index) => h(ReadOnlyImage, { key: `${image.attachmentId}-${index}`, envId, image, compact: true })),
                )
              : null,
          )
        : h('div', { className: 'dgc-tool-section dgc-muted dgc-tool-nodata' }, `${t('viewer.result')} —`),
    ),
  );
}

function ChatNoticeItem({ item }) {
  const label = item.kind === 'user-approval' ? t('viewer.roleApproval') : item.kind === 'subagent-settled' ? t('viewer.roleSettled') : vText('系统提示', 'Notice');
  return h(
    'div',
    { className: 'dgc-chat-notice' },
    h(Icon, { name: 'info', size: 13 }),
    h('span', { className: 'dgc-chat-notice-label' }, label),
    h('span', { className: 'dgc-chat-notice-text' }, item.text),
  );
}

// ── plugins ────────────────────────────────────────────────────────────────

function PluginsView({ envId, env }) {
  const resource = useEnvResource(envId, '/plugins');
  const [query, setQuery] = useState('');
  const plugins = resource.data?.plugins || [];
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return plugins;
    return plugins.filter((plugin) =>
      [plugin.name, plugin.description, plugin.version].filter(Boolean).some((value) => String(value).toLowerCase().includes(needle)),
    );
  }, [plugins, query]);
  const profile = env?.profile || resource.data?.profile || '';

  return h(
    'div',
    { className: 'dgc-pane' },
    h(PaneHead, {
      eyebrow: t('nav.plugins'),
      eyebrowIcon: 'plugins',
      title: t('plugins.title'),
      description: `${profile ? `${t('plugins.profile')}：${profile} · ` : ''}${t('plugins.manifestHint')}`,
      actions: h(ReadonlyBadge),
    }),
    h(
      'div',
      { className: 'dgc-pane-body' },
      h(
        'div',
        { className: 'dgc-pane-toolbar' },
        h(
          'label',
          { className: 'dgc-search-field' },
          h(Icon, { name: 'search', size: 14 }),
          h('input', { type: 'search', value: query, placeholder: t('common.search'), onChange: (event) => setQuery(event.target.value) }),
        ),
        h('span', { className: 'dgc-muted dgc-pane-count' }, t('plugins.count', { n: plugins.length })),
      ),
      resource.loading
        ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
        : resource.error
          ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 20 }), h('p', null, resource.error), h(Button, { variant: 'secondary', icon: 'refresh', onClick: resource.reload }, t('common.retry')))
          : filtered.length === 0
            ? h('div', { className: 'dgc-empty' }, h(Icon, { name: 'plugins', size: 24 }), h('p', null, t('plugins.empty')))
            : h(
                'div',
                { className: 'dgc-list' },
                filtered.map((plugin) =>
                  h(
                    'article',
                    { className: 'dgc-list-row', key: plugin.name },
                    h('div', { className: 'dgc-list-icon' }, h(Icon, { name: 'plugins', size: 18 })),
                    h(
                      'div',
                      { className: 'dgc-list-main' },
                      h(
                        'div',
                        { className: 'dgc-list-title-row' },
                        h('strong', { className: 'dgc-list-title' }, plugin.name),
                        plugin.version ? h('span', { className: 'dgc-list-version' }, plugin.version) : null,
                        h(Badge, { tone: plugin.official ? 'official' : 'community' }, plugin.official ? t('badge.official') : t('badge.community')),
                        h(Badge, { tone: plugin.enabled ? 'success' : 'neutral' }, plugin.enabled ? t('badge.enabled') : t('badge.disabled')),
                      ),
                      h('p', { className: 'dgc-list-desc' }, plugin.description || t('plugins.noDescription')),
                      h(
                        'div',
                        { className: 'dgc-list-meta' },
                        h('span', null, `${t('plugins.profile')} ${plugin.profile || profile || '—'}`),
                        plugin.dependency ? h('span', { title: plugin.dependency }, `${t('plugins.dependency')} ${plugin.dependency}`) : null,
                      ),
                    ),
                    h(
                      'div',
                      { className: 'dgc-list-switch' },
                      h(StaticSwitch, {
                        checked: Boolean(plugin.enabled),
                        label: `${plugin.name} ${plugin.enabled ? t('badge.enabled') : t('badge.disabled')}`,
                        onStatic: () => notify(t('plugins.toggleHint')),
                      }),
                    ),
                  ),
                ),
              ),
    ),
  );
}

// ── skills ─────────────────────────────────────────────────────────────────

function SkillsView({ envId, env }) {
  const resource = useEnvResource(envId, '/skills');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const [detail, setDetail] = useState({ loading: false, error: '', skill: null });
  const skills = resource.data?.skills || [];
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return skills;
    return skills.filter((skill) =>
      [skill.name, skill.description].filter(Boolean).some((value) => String(value).toLowerCase().includes(needle)),
    );
  }, [skills, query]);

  function openSkill(name) {
    setSelected(name);
    setDetail({ loading: true, error: '', skill: null });
    apiRequest(`/api/envs/${encodeURIComponent(envId)}/skills/${encodeURIComponent(name)}`)
      .then((data) => setDetail({ loading: false, error: '', skill: data.skill }))
      .catch((error) => setDetail({ loading: false, error: error.message, skill: null }));
  }

  if (selected) {
    return h(
      'div',
      { className: 'dgc-pane' },
      h(PaneHead, {
        eyebrow: t('nav.skills'),
        eyebrowIcon: 'skill',
        title: detail.skill?.name || selected,
        description: detail.skill?.description || '',
        actions: h(
          React.Fragment,
          null,
          h(Button, { variant: 'ghost', icon: 'arrowLeft', onClick: () => setSelected('') }, t('skills.back')),
          detail.skill ? h(Badge, { tone: detail.skill.enabled ? 'success' : 'neutral' }, detail.skill.enabled ? t('badge.enabled') : t('badge.disabled')) : null,
          h(ReadonlyBadge),
        ),
      }),
      h(
        'div',
        { className: 'dgc-pane-body' },
        detail.loading
          ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
          : detail.error
            ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 20 }), h('p', null, detail.error))
            : h(
                'div',
                { className: 'dgc-skill-detail' },
                h('div', { className: 'dgc-skill-detail-head' }, h(Icon, { name: 'book', size: 14 }), h('span', null, t('skills.content'))),
                h(Markdown, { text: detail.skill?.content || '' }),
              ),
      ),
    );
  }

  return h(
    'div',
    { className: 'dgc-pane' },
    h(PaneHead, {
      eyebrow: t('nav.skills'),
      eyebrowIcon: 'skill',
      title: t('skills.title'),
      description: t('skills.manifestHint'),
      actions: h(ReadonlyBadge),
    }),
    h(
      'div',
      { className: 'dgc-pane-body' },
      h(
        'div',
        { className: 'dgc-pane-toolbar' },
        h(
          'label',
          { className: 'dgc-search-field' },
          h(Icon, { name: 'search', size: 14 }),
          h('input', { type: 'search', value: query, placeholder: t('common.search'), onChange: (event) => setQuery(event.target.value) }),
        ),
        h('span', { className: 'dgc-muted dgc-pane-count' }, t('skills.count', { n: skills.length })),
      ),
      resource.loading
        ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
        : resource.error
          ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 20 }), h('p', null, resource.error), h(Button, { variant: 'secondary', icon: 'refresh', onClick: resource.reload }, t('common.retry')))
          : filtered.length === 0
            ? h('div', { className: 'dgc-empty' }, h(Icon, { name: 'skill', size: 24 }), h('p', null, t('skills.empty')))
            : h(
                'div',
                { className: 'dgc-list' },
                filtered.map((skill) =>
                  h(
                    'article',
                    { className: 'dgc-list-row', key: skill.name },
                    h('button', { type: 'button', className: 'dgc-list-open', onClick: () => openSkill(skill.name), title: t('skills.open') }, h(Icon, { name: 'book', size: 18 })),
                    h(
                      'button',
                      { type: 'button', className: 'dgc-list-main dgc-list-main-btn', onClick: () => openSkill(skill.name) },
                      h(
                        'div',
                        { className: 'dgc-list-title-row' },
                        h('strong', { className: 'dgc-list-title' }, skill.name),
                        h(Badge, { tone: skill.enabled ? 'success' : 'neutral' }, skill.enabled ? t('badge.enabled') : t('badge.disabled')),
                      ),
                      h('p', { className: 'dgc-list-desc' }, skill.description || t('skills.noDescription')),
                      h('div', { className: 'dgc-list-meta' }, h('span', null, `${t('skills.open')} →`)),
                    ),
                    h(
                      'div',
                      { className: 'dgc-list-switch' },
                      h(StaticSwitch, {
                        checked: Boolean(skill.enabled),
                        label: `${skill.name} ${skill.enabled ? t('badge.enabled') : t('badge.disabled')}`,
                        onStatic: () => notify(t('skills.toggleHint')),
                      }),
                    ),
                  ),
                ),
              ),
    ),
  );
}

// ── settings ───────────────────────────────────────────────────────────────

function SettingsView({ envId, env }) {
  const resource = useEnvResource(envId, '/settings');
  const settings = resource.data?.settings;
  const theme = settings?.theme || 'unknown';
  const transcriptView = settings?.transcriptView || 'standard';
  const performanceUsage = settings?.performanceUsage || 'detailed';
  const themeOptions = [
    ['light', 'settings.theme.light'],
    ['dark', 'settings.theme.dark'],
    ['system', 'settings.theme.system'],
  ];
  const transcriptOptions = [
    ['standard', 'settings.transcriptView.standard'],
    ['detailed', 'settings.transcriptView.detailed'],
  ];
  const performanceOptions = [
    ['simple', 'settings.performanceUsage.simple'],
    ['detailed', 'settings.performanceUsage.detailed'],
  ];
  const staticClick = () => notify(t('toast.readOnly'));

  function choiceGroup(label, current, options) {
    return h(
      'div',
      { className: 'dgc-setting-row' },
      h('span', { className: 'dgc-setting-label' }, label),
      h(
        'div',
        { className: 'dgc-segment', role: 'group', 'aria-label': label },
        options.map(([value, key]) =>
          h(
            'button',
            {
              key: value,
              type: 'button',
              className: current === value ? 'is-selected' : '',
              onClick: staticClick,
              'aria-pressed': current === value ? 'true' : 'false',
            },
            t(key),
          ),
        ),
      ),
    );
  }

  return h(
    'div',
    { className: 'dgc-pane' },
    h(PaneHead, {
      eyebrow: t('nav.settings'),
      eyebrowIcon: 'settings',
      title: t('settings.title'),
      description: t('settings.readOnlyHint'),
      actions: h(ReadonlyBadge),
    }),
    h(
      'div',
      { className: 'dgc-pane-body' },
      resource.loading
        ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
        : resource.error
          ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 20 }), h('p', null, resource.error), h(Button, { variant: 'secondary', icon: 'refresh', onClick: resource.reload }, t('common.retry')))
          : h(
              'div',
              { className: 'dgc-settings-grid' },
              h(
                'section',
                { className: 'dgc-vcard dgc-settings-card' },
                h('h4', null, t('settings.appearance')),
                choiceGroup(t('settings.theme'), theme, themeOptions),
                h('p', { className: 'dgc-hint' }, h(Icon, { name: 'info', size: 13 }), t('settings.readOnlyHint')),
              ),
              h(
                'section',
                { className: 'dgc-vcard dgc-settings-card' },
                h('h4', null, t('settings.chat')),
                choiceGroup(t('settings.transcriptView'), transcriptView, transcriptOptions),
                choiceGroup(t('settings.performanceUsage'), performanceUsage, performanceOptions),
              ),
              h(
                'section',
                { className: 'dgc-vcard dgc-settings-card' },
                h('h4', null, t('settings.environment')),
                h(
                  'div',
                  { className: 'dgc-kv' },
                  (settings?.homes || []).map((home, index) =>
                    h(
                      React.Fragment,
                      { key: `${home.home}-${index}` },
                      h('span', { className: 'dgc-kv-key' }, t('settings.home')),
                      h('span', { className: 'dgc-kv-value dgc-mono', title: home.home }, home.home),
                      h('span', { className: 'dgc-kv-key' }, t('settings.profile')),
                      h('span', { className: 'dgc-kv-value' }, home.profile),
                      h('span', { className: 'dgc-kv-key' }, t('settings.bundles')),
                      h('span', { className: 'dgc-kv-value' }, String(home.bundleCount)),
                      h('span', { className: 'dgc-kv-key' }, t('settings.dependencies')),
                      h('span', { className: 'dgc-kv-value' }, String(home.dependencyCount)),
                    ),
                  ),
                ),
              ),
              h(
                'section',
                { className: 'dgc-vcard dgc-settings-card' },
                h('h4', null, t('settings.about')),
                h('p', { className: 'dgc-muted' }, t('settings.aboutText')),
              ),
            ),
    ),
  );
}
